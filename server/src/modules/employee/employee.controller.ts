import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  UploadedFile,
  Req,
  UseGuards,
  UseInterceptors, UsePipes, Res,
} from '@nestjs/common';
import { EmployeeService } from './employee.service';
import { CreateEmployeeDto } from './dto/create-employee.dto';
import { ParamsEmployeeDto } from './dto/params-employee.dto';
import { UpdateEmployeeDto } from './dto/update-employee.dto';
import { ApiBody, ApiConsumes, ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import { ResponseEmployeetDto } from '@/modules/employee/dto/resource-employee.dto';
import { AuthGuard } from '@nestjs/passport';
import { FileInterceptor } from '@nestjs/platform-express';
import { FileUploadDto, SingleFileResponseDto } from '@/modules/file-upload/dto';
import { User } from '@/common/decorators/user.decorator';
import { Response } from 'express';
import * as ExcelJS from 'exceljs';
import dayjs from 'dayjs';
import { responseMessage } from '@/utils';
@Controller('employee')
export class EmployeeController {
  constructor(private readonly employeeService: EmployeeService) {}
  // 添加
  @Post()
  @ApiOkResponse({ type: ResponseEmployeetDto })
  @ApiOperation({ summary: '创建人员' })
  create(@Body() body: CreateEmployeeDto) {
    return this.employeeService.create(body);
  }
  @Post('/import')
  @UseGuards(AuthGuard('jwt'))
  @UseInterceptors(FileInterceptor('file'))
  @Post('single-file')
  @ApiConsumes('multipart/form-data')
  @ApiOkResponse({ type: SingleFileResponseDto })
  @ApiBody({
    description: '单个文件上传',
    type: FileUploadDto,
  })
  @ApiOkResponse({ type: ResponseEmployeetDto })
  @ApiOperation({ summary: '批量导入' })
  importAll(@UploadedFile() file: Express.Multer.File, @User() user) {
    return this.employeeService.importAll(file,user.orgId)
  }
  @Get()
  @ApiOkResponse({ type: ResponseEmployeetDto })
  @ApiOperation({ summary: '查询人员列表' })
  findAll(@Query() params:ParamsEmployeeDto) {
    return this.employeeService.findAll(params);
  }
  @Get('/excel')
  async exportWorkers(@Query() params:ParamsEmployeeDto,@Res() res: Response) {
    // 模拟从数据库查询数据（替换为实际数据库查询）

    const buffer:any= await this.employeeService.exportWorkersToExcel(params);
    res.set({
      'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'Content-Disposition': 'attachment; filename=workers.xlsx',
      'Content-Length': buffer.length
    });
    res.end(buffer);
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
  update(@Param('id') id: string, @Body() updateEmployee: UpdateEmployeeDto) {
    return this.employeeService.update(id, updateEmployee);
  }

  @Delete(':id')
  @ApiOkResponse({ type: ResponseEmployeetDto })
  @ApiOperation({ summary: '删除人员' })
  remove(@Param('id') id: string) {
    return this.employeeService.remove(id);
  }
}
