import { Controller, Get, Post, Body, Patch,Query, Param, Delete, UseInterceptors, UseGuards } from '@nestjs/common';
import { CompanyService } from './company.service';
import { ResponseCompanyDto } from './dto/Response-company.dto';
import { CreateCompanyDto } from './dto/Create-company.dto';
import { UpdateCompanyDto } from './dto/Update-company.dto';
import { ApiBearerAuth, ApiHeader, ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { LoggerInterceptor } from '@/interceptor/logger.interceptor';
import { AuthGuard } from '@nestjs/passport';

@ApiTags('系统管理-菜单管理')
@ApiHeader({
  name: 'Authorization',
  required: true,
  description: 'token令牌',
})
@ApiBearerAuth()
@Controller('company')
@UseInterceptors(LoggerInterceptor)
@UseGuards(AuthGuard('jwt'))
export class CompanyController {
  constructor(private readonly companyService: CompanyService) {}

  @Post()
  @ApiOkResponse({ type: ResponseCompanyDto })
  @ApiOperation({ summary: '添加公司' })
  create(@Body() createCompanyDto: CreateCompanyDto) {
    console.log(createCompanyDto);
    return this.companyService.create(createCompanyDto);
  }
  @Get()
  @ApiOkResponse({ type: ResponseCompanyDto })
  @ApiOperation({ summary: '查询公司' })
  findAll() {
    return this.companyService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.companyService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateCompanyDto: UpdateCompanyDto) {
    return this.companyService.update(id, updateCompanyDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.companyService.remove(id);
  }
}
