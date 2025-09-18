/*
 * @Author: 白雾茫茫丶<baiwumm.com>
 * @Date: 2024-07-10 13:47:29
 * @LastEditors: 白雾茫茫丶<baiwumm.com>
 * @LastEditTime: 2024-07-10 13:47:40
 * @Description: PrismaModule
 */
import { Module } from '@nestjs/common';

import { PrismaService } from './prisma.service';
import { TenantAwarePrismaService } from './tenant-aware-prisma.service';
@Module({
  providers: [PrismaService,TenantAwarePrismaService],
  exports: [PrismaService,TenantAwarePrismaService],
})
export class PrismaModule {}
