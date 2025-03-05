import { Module } from '@nestjs/common';
import { ProjectLogService } from './project-log.service';
import { ProjectLogController } from './project-log.controller';
import { PrismaModule } from '@/modules/prisma/prisma.module';

@Module({
  imports:[PrismaModule],
  controllers: [ProjectLogController],
  providers: [ProjectLogService],
})
export class ProjectLogModule {}
