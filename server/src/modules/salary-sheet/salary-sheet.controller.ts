import { Controller, Get, Post, Body, Patch, Param, Delete, Query, Res } from '@nestjs/common';
import { SalarySheetService } from './salary-sheet.service';
import { CreateSalarySheetDto } from './dto/create-salary-sheet.dto';
import { UpdateSalarySheetDto } from './dto/update-salary-sheet.dto';
import { Cron, CronExpression } from '@nestjs/schedule';
import dayjs from 'dayjs';
import { Response } from 'express';
// import { contentDisposition } from 'content-disposition';
@Controller('salary-sheet')
export class SalarySheetController {
  constructor(private readonly salarySheetService: SalarySheetService) {}

  @Post()
  create(@Body() createSalarySheetDto: CreateSalarySheetDto) {
    return this.salarySheetService.create(createSalarySheetDto);
  }

  @Get()
  findAll(@Query() params:any) {
    return this.salarySheetService.findAll(params.date);
  }
  @Get('/export_file')
   exportFile( @Query() params?:any) {
    return  this.salarySheetService.exportFile(params);
  }
  @Get('/salary')
  @Cron('0 0 0 1 * *', {
    name: 'monthlyJob',
    timeZone: 'Asia/Shanghai', // 按需设置时区
  })
  setwageSchedule() {
    // create
    return this.salarySheetService.createSalary(dayjs().format('YYYY-MM-DD'));
  }
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.salarySheetService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateSalarySheetDto: UpdateSalarySheetDto) {
    return this.salarySheetService.update(+id, updateSalarySheetDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.salarySheetService.remove(+id);
  }
}
