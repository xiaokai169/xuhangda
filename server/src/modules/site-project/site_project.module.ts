import { Module } from '@nestjs/common';
import { SiteProjectService } from './site_project.service';
import { SiteProjectController } from './site_project.controller';
import { PrismaModule } from '@/modules/prisma/prisma.module';
import { OperationLogModule } from '@/modules/system-manage/operation-log/operation-log.module';
import { DictionaryModule } from '@/modules/system-manage/dictionary/dictionary.module';

@Module({
  imports: [PrismaModule, OperationLogModule,DictionaryModule],
  controllers: [SiteProjectController],
  providers: [SiteProjectService],
})
export class SiteProjectModule {}
