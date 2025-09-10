// src/advances/advances.module.ts
import { Module } from '@nestjs/common';
import { AdvancesService } from './advances.service';
import { PrismaModule } from '@/modules/prisma/prisma.module';
import { AdvancesController } from './advances.controller';
@Module({
  imports: [PrismaModule],
  controllers: [AdvancesController],
  providers: [AdvancesService], // 注册Service和PrismaService
})
export class AdvancesModule {}