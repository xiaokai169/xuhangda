import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { EmployeeService } from './employee.service';
import { CreateEmployeeDto } from './dto/create-employee.dto';
import { ParamsEmployeeDto } from './dto/params-employee.dto';
import { UpdateEmployeeDto } from './dto/update-employee.dto';
import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import { ResponseEmployeetDto } from '@/modules/employee/dto/resource-employee.dto';

@Controller('employee')
export class EmployeeController {
  constructor(private readonly employeeService: EmployeeService) {}
  @Post()
  @ApiOkResponse({ type: ResponseEmployeetDto })
  @ApiOperation({ summary: '创建人员' })
  create(@Body() createEmployeeDto: CreateEmployeeDto) {
    return this.employeeService.create(createEmployeeDto);
  }

  @Get()
  @ApiOkResponse({ type: ResponseEmployeetDto })
  @ApiOperation({ summary: '查询人员列表' })
  findAll(@Query() params:ParamsEmployeeDto) {
    return this.employeeService.findAll(params);
  }

  @Get(':id')
  @ApiOkResponse({ type: ResponseEmployeetDto })
  @ApiOperation({ summary: '查询人员详情' })
  findOne(@Param('id') id: string) {
    return this.employeeService.findOne(id);
  }

  @Patch(':id')
  @ApiOkResponse({ type: ResponseEmployeetDto })
  @ApiOperation({ summary: '修改人员信息' })
  update(@Param('id') id: string, @Body() updateEmployeeDto: UpdateEmployeeDto) {
    return this.employeeService.update(id, updateEmployeeDto);
  }

  @Delete(':id')
  @ApiOkResponse({ type: ResponseEmployeetDto })
  @ApiOperation({ summary: '删除人员' })
  remove(@Param('id') id: string) {
    return this.employeeService.remove(id);
  }
}
