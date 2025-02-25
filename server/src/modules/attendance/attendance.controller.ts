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
    // 根据项目id  以及项目的起止日期查询 该项目下的所有员工的考勤信息

    return this.attendanceService.findAll(params);
  }
  @Get('detail')
  findDetail(@Query() params: any) {
      return this.attendanceService.findDetail(params);
  }
  @Get(':id/:day')
  findOne(@Param('id') id: string,@Param('day') day: string) {
    return this.attendanceService.findOne(id,day);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateAttendanceDto: UpdateAttendanceDto) {
    return this.attendanceService.update(+id, updateAttendanceDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.attendanceService.remove(+id);
  }
}
