// src/advances/advances.controller.ts
import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  ParseUUIDPipe,
  HttpCode,
  HttpStatus, UseGuards,
} from '@nestjs/common';
import { AdvancesService } from './advances.service';
import { CreateAdvanceDto } from './dto/create-advance.dto';
import { UpdateAdvanceDto } from './dto/update-advance.dto';
import { AdvanceFilterDto } from './dto/advance-filter.dto';
import {Prisma } from '@prisma/client';
import { ApiBearerAuth, ApiHeader } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';

@Controller('advances')
@ApiHeader({
  name: 'Authorization',
  required: true,
  description: 'token令牌',
})
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'))
export class AdvancesController {
  constructor(private readonly advancesService: AdvancesService) {}

  @Post()
  create(@Body() createAdvanceDto: Prisma.AdvanceUncheckedCreateInput) {
    if(createAdvanceDto.employeeId) {
      createAdvanceDto.employeeId = String(createAdvanceDto.employeeId);
    }
    return this.advancesService.create(createAdvanceDto);
  }

  @Get()
  findAll(@Query() filters: AdvanceFilterDto) {
    return this.advancesService.findAll(filters);
  }

  @Get(':id')
  findOne(@Param('id', ParseUUIDPipe) id: string) { // 使用ParseUUIDPipe验证ID格式
    return this.advancesService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id', ParseUUIDPipe) id: string, @Body() updateAdvanceDto: UpdateAdvanceDto) {
    return this.advancesService.update(id, updateAdvanceDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.advancesService.remove(id);
  }

  // 额外的端点：获取某个员工的所有借支记录
  @Get('employee/:employeeId')
  findByEmployeeId(@Param('employeeId') employeeId: string) {
    return this.advancesService.findByEmployeeId(employeeId);
  }
}