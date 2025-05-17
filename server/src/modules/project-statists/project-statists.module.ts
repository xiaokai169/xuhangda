import { Module } from '@nestjs/common';
import { ProjectStatistsService } from './project-statists.service';
import { ProjectStatistsController } from './project-statists.controller';
import { SiteProjectModule } from '@/modules/site-project/site_project.module';
import { PrismaModule } from '@/modules/prisma/prisma.module';

@Module({
  imports: [PrismaModule,SiteProjectModule],
  controllers: [ProjectStatistsController],
  providers: [ProjectStatistsService],
})
export class ProjectStatistsModule {}
