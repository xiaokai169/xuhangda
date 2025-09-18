// src/middleware/tenant.middleware.ts
import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '@/modules/prisma/prisma.service';

@Injectable()
export class TenantMiddleware implements NestMiddleware {
  constructor(
    private readonly jwtService: JwtService,
    private readonly prisma: PrismaService,
  ) {}

  async use(req: Request, res: Response, next: NextFunction) {
    try {
      // 1. 从认证头中提取 token
      const authHeader = req.headers.authorization;
      if (!authHeader) {
        return res.status(401).json({ error: '未提供认证令牌' });
      }

      const token = authHeader.replace('Bearer ', '');

      // 2. 验证 JWT token
      const decoded = this.jwtService.verify(token);
      if (!decoded.sub) {
        return res.status(401).json({ error: '无效的令牌' });
      }

      // 3. 获取用户及其租户信息
      const user = await this.prisma.user.findUnique({
        where: { id: decoded.sub },
        select: {
          id: true,
          orgId: true,
          role: {
            select: {
              roleType: true
            }
          }
        }
      });

      if (!user) {
        return res.status(404).json({ error: '用户不存在' });
      }

      // 4. 将租户信息添加到请求对象中
      req['tenant'] = {
        userId: user.id,
        tenantId: user.orgId,
        roleType: user.role.roleType,
        accessScope: ['SYSTEM_ADMIN', 'READONLY_ALL'].includes(user.role.roleType) ? 'all' : 'own'
      };

      next();
    } catch (error) {
      console.error('租户中间件错误:', error);
      return res.status(500).json({ error: '服务器内部错误' });
    }
  }
}