import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { AttendanceService } from './attendance.service';
import { CreateAttendanceDto } from './dto/create-attendance.dto';
import { UpdateAttendanceDto } from './dto/update-attendance.dto';

@Controller('attendance')
export class AttendanceController {
  constructor(private readonly attendanceService: AttendanceService) {}

  @Post()
  create(@Body() createAttendanceDto: CreateAttendanceDto[]) {
    return this.attendanceService.create(createAttendanceDto);
  }

  @Get()
  findAll(@Query() params: any) {
    // 查询所有的人

    return this.attendanceService.findAll(params);
  }
  @Get('createAttendance')
  createAttendance(@Query() date: { date:Date }) {
    // 查询所有的人
    console.log('调用定时器',date);
    return this.attendanceService.createAttendance(date.date);
  }
  @Get('checkAndUpdateMissingSignIn')
  checkAndUpdateMissingSignIn() {
    // 查询所有的人
    return this.attendanceService.checkAndUpdateMissingSignIn();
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
}
