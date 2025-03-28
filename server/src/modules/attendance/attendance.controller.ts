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
  } @Get('createAttendance')
  createAttendance() {
    // 查询所有的人
    console.log('调用定时器');
    return this.attendanceService.createAttendance();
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
