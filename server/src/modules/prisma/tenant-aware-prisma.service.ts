// src/prisma/tenant-aware-prisma.service.ts
import { Injectable, Scope, Inject } from '@nestjs/common';
import { REQUEST } from '@nestjs/core';
import { PrismaService } from './prisma.service';

@Injectable({ scope: Scope.REQUEST }) // 每个请求都有独立的实例
export class TenantAwarePrismaService {
  constructor(
    private readonly prisma: PrismaService,
    @Inject(REQUEST) private readonly request: Request,
  ) {}

  // 重写 Prisma 方法，自动添加租户过滤
  get project() {
    return this.addTenantFilter(this.prisma.project);
  }

  get employee() {
    return this.addTenantFilter(this.prisma.employee);
  }

  get purchase() {
    return this.addTenantFilter(this.prisma.purchase);
  }
  get salarySheet() {
    return this.addTenantFilter(this.prisma.salarySheet);
  }

  // ...为其他需要隔离的模型添加类似方法

  /**
   * 为查询添加租户过滤器
   */
  private addTenantFilter(model: any) {
    const tenant = this.request['tenant'];

    // 系统管理员和只读账号可以访问所有数据
    if (tenant && tenant.accessScope === 'all') {
      return model;
    }

    // 为其他角色添加租户过滤
    if (tenant && tenant.accessScope === 'own') {
      return model.extend({
        query: {
          $allOperations: ({ args, query }) => {
            args = args || {};
            args.where = { ...args.where, orgId: tenant.tenantId };
            return query(args);
          },
        },
      });
    }

    return model;
  }

  // 保留原始 Prisma 方法
  $transaction(...args: any[]) {
    // @ts-ignore
    return this.prisma.$transaction(...args);
  }

  $disconnect() {
    return this.prisma.$disconnect();
  }
}