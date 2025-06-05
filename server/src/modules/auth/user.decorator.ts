// src/auth/user.decorator.ts
import { createParamDecorator, ExecutionContext } from '@nestjs/common';

/**
 * 自定义装饰器：从请求中获取用户信息（通常来自 JWT 解析后附加到请求的 user 对象）
 * @example @User() user: UserEntity
 * @example @User('id') userId: string
 */
export const User = createParamDecorator(
  (data: keyof any | undefined, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    const user = request.user; // 用户信息由 AuthGuard 解析 JWT 后注入到 request.user

    // 如果指定了数据字段（如 @User('id')），则返回对应字段值；否则返回完整用户对象
    return data ? user?.[data] : user;
  },
);