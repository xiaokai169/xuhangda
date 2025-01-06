import { Module } from '@nestjs/common';
import { OaProjectService } from './oa_project.service';
import { OaProjectController } from './oa_project.controller';

@Module({
  controllers: [OaProjectController],
  providers: [OaProjectService],
})
export class OaProjectModule {}
