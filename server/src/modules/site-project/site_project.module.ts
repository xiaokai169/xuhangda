import { Module } from '@nestjs/common';
import { SiteProjectService } from './site_project.service';
import { SiteProjectController } from './site_project.controller';
import { PrismaModule } from '@/modules/prisma/prisma.module';
import { OperationLogModule } from '@/modules/system-manage/operation-log/operation-log.module';

@Module({
  imports: [PrismaModule, OperationLogModule],
  controllers: [SiteProjectController],
  providers: [SiteProjectService],
})
export class SiteProjectModule {}
