// src/purchase/purchase.module.ts
import { Module } from '@nestjs/common';
import { PurchaseService } from './purchase.service';
import { PurchaseController } from './purchase.controller';
import { PrismaService } from '../prisma/prisma.service'; // 引入 PrismaService

@Module({
  controllers: [PurchaseController],
  providers: [
    PurchaseService,
    PrismaService, // 将 PrismaService 注册为提供者
  ],
})
export class PurchaseModule {}