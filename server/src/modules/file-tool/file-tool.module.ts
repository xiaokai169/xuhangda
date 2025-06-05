import { Module } from '@nestjs/common';
import { FileToolService } from './file-tool.service';
import { FileToolController } from './file-tool.controller';
import { ScheduleModule } from '@nestjs/schedule';

@Module({
  imports: [ScheduleModule.forRoot()],
  providers: [FileToolService],
  controllers: [FileToolController],
  exports: [FileToolService],
})
export class FileToolModule {}