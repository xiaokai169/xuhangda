import { Module } from '@nestjs/common';
import { SiteProjectService } from './site_project.service';
import { SiteProjectController } from './site_project.controller';
import { PrismaModule } from '@/modules/prisma/prisma.module';
import { OperationLogModule } from '@/modules/system-manage/operation-log/operation-log.module';
import { DictionaryModule } from '@/modules/system-manage/dictionary/dictionary.module';
import {UserManageModule} from '@/modules/system-manage/user-manage/user-manage.module'
import { DictionaryService } from '@/modules/system-manage/dictionary/dictionary.service';
@Module({
  imports: [PrismaModule, OperationLogModule,DictionaryModule,UserManageModule],
  controllers: [SiteProjectController],
  providers: [SiteProjectService],
  exports: [SiteProjectService],
})
export class SiteProjectModule {}
