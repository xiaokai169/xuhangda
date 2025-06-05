import { Module } from '@nestjs/common';
import { AttendanceService } from './attendance.service';
import { AttendanceController } from './attendance.controller';
import { PrismaModule } from '@/modules/prisma/prisma.module';
import { OperationLogModule } from '@/modules/system-manage/operation-log/operation-log.module';
import { DictionaryModule } from '@/modules/system-manage/dictionary/dictionary.module';
import {EmployeeModule} from '@/modules/employee/employee.module'
import {MessageModule} from '@/modules/administrative/message/message.module';
import {  FileToolModule } from '@/modules/file-tool/file-tool.module'
@Module({
  imports: [PrismaModule, OperationLogModule,DictionaryModule,EmployeeModule,MessageModule,FileToolModule],
  controllers: [AttendanceController],
  providers: [AttendanceService],
})
export class AttendanceModule {}
