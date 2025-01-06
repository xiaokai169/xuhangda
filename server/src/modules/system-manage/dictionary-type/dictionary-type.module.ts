import { Module } from '@nestjs/common';
import { DictionaryTypeService } from './dictionary-type.service';
import { DictionaryTypeController } from './dictionary-type.controller';
import { PrismaModule } from '@/modules/prisma/prisma.module';
import { OperationLogModule } from '@/modules/system-manage/operation-log/operation-log.module';

@Module({
  imports: [PrismaModule,OperationLogModule],
  controllers: [DictionaryTypeController],
  providers: [DictionaryTypeService],
})
export class DictionaryTypeModule {}
