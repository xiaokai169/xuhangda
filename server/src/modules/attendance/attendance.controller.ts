import { Controller, Get, Post, Body, Patch, Param, Delete, Query, Session, Res } from '@nestjs/common';
import { AttendanceService } from './attendance.service';
import { CreateAttendanceDto } from './dto/create-attendance.dto';
import { UpdateAttendanceDto } from './dto/update-attendance.dto';
import { SaveMessageDto } from '@/modules/administrative/message/dto/save-message.dto';
import { Cron, CronExpression } from '@nestjs/schedule';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { EVENTBUS_TYPE } from '@/enums';
import dayjs from 'dayjs';
import { responseMessage } from '@/utils';
import { ParamsEmployeeDto } from '@/modules/employee/dto/params-employee.dto';
import { Response } from 'express';

@Controller('attendance')
export class AttendanceController {
  constructor(private readonly attendanceService: AttendanceService,private eventEmitter: EventEmitter2) {}

  @Post()
  create(@Body() createAttendanceDto: CreateAttendanceDto[]) {
    return this.attendanceService.create(createAttendanceDto);
  }

  @Get()
  findAll(@Query() params: any,@Session() session:CommonType.SessionInfo) {
    // 查询所有的人
    return this.attendanceService.findAll(params);
  }
  // @Get('createAttendance')
  // @Cron(CronExpression.EVERY_DAY_AT_MIDNIGHT)
  // createAttendance(@Query() date: { date:Date }) {
  //   // 查询所有的人
  //   console.log('调用定时器',date);
  //   return this.attendanceService.createAttendance(date.date);
  // }
  @Get('thereIsOne')
  @Cron(CronExpression.EVERY_DAY_AT_6PM)
  async thereIsOne( @Session() session: CommonType.SessionInfo) {
    // 查询所有的人
    const result =await this.attendanceService.thereIsOne(session);
    if(result&&result.data) {
    this.eventEmitter.emit(EVENTBUS_TYPE.MESSAGE_CREATE, result.data);
    }
  }
  @Get('checkAndUpdateMissingSignIn')
  @Cron(CronExpression.EVERY_DAY_AT_5AM)
  checkAndUpdateMissingSignIn() {
    // 查询所有的人
    // 创建每天签到的基础信息
    this.attendanceService.createAttendance(dayjs().toDate())
    // 昨天如果有没有签到的显示缺卡
    this.attendanceService.checkAndUpdateMissingSignIn();
    return responseMessage('','调用定时器',200)
  }
  @Get('detail')
  findDetail(@Query() params: any) {
      return this.attendanceService.findDetail(params);
  }
  @Get(':id/:day')
  findOne(@Param('id') id: string,@Param('day') day: string) {
    return this.attendanceService.findOne(id,day);
  }

  @Patch()
  update( @Body() updateAttendanceDto: UpdateAttendanceDto[]) {
    return this.attendanceService.update(updateAttendanceDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.attendanceService.remove(+id);
  }
  @Get('ExportAttendanceRecordsMonth')
  async exportAttendanceRecordsMonth(@Res() res: Response,@Param('dateStr') dateStr?: string) {
      // 模拟从数据库查询数据（替换为实际数据库查询）
      const buffer:any= await this.attendanceService.exportAttendanceRecordsMonth(dateStr);
    console.log(buffer.length);
    let date = dateStr?dayjs(dateStr).format('YYYY年MM月'):dayjs().format('YYYY年MM月');
    console.log(date);
    let str = 'attachment; filename=考勤记录.xlsx';
      res.set({
        'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'Content-Disposition': 'attachment; filename=workers.xlsx',
        'Content-Length': buffer.length
      });
      res.end(buffer);
  }
}
