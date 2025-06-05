import { Module } from '@nestjs/common';
import { SalarySheetService } from './salary-sheet.service';
import { SalarySheetController } from './salary-sheet.controller';
import { EmployeeModule } from '@/modules/employee/employee.module';
import { PrismaModule } from '@/modules/prisma/prisma.module';
import { DictionaryModule } from '@/modules/system-manage/dictionary/dictionary.module';
import { MessageModule } from '@/modules/administrative/message/message.module';
import {  FileToolModule } from '@/modules/file-tool/file-tool.module'

@Module({
  imports: [PrismaModule, DictionaryModule,EmployeeModule,MessageModule,FileToolModule],
  controllers: [SalarySheetController],
  providers: [SalarySheetService],
})
export class SalarySheetModule {}
