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
  UseInterceptors,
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
@Controller('employee')
export class EmployeeController {
  constructor(private readonly employeeService: EmployeeService) {}
  // 添加
  @Post()
  @ApiOkResponse({ type: ResponseEmployeetDto })
  @ApiOperation({ summary: '创建人员' })
  create(@Body() body: CreateEmployeeDto) {
    console.log(body);
    return this.employeeService.create(body);
  }
  @Post('/export')
  // @UseGuards(AuthGuard('jwt'))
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
  exportAll(@UploadedFile() file: Express.Multer.File) {
    console.log(file);
    return this.employeeService.exportAll(file)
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
