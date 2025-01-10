import { Controller, Get, Post, Body,Query, Patch, Param, Delete, UseInterceptors, UseGuards } from '@nestjs/common';
import { SiteProjectService } from './site_project.service';
import { CreateSiteProjectDto } from './dto/create-site_project.dto';
import { UpdateSiteProjectDto } from './dto/update-site_project.dto';
import { ParamsSiteProjectDto } from '@/modules/site-project/dto/params-site_project.dto';
import { ApiBearerAuth, ApiHeader, ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { LoggerInterceptor } from '@/interceptor/logger.interceptor';
import { AuthGuard } from '@nestjs/passport';
import { ResponseSiteProjectDto } from '@/modules/site-project/dto/resource-site_project.dto';


@ApiTags('项目管理-项目列表')
// @ApiHeader({
//   name: 'Authorization',
//   required: true,
//   description: 'token令牌',
// })
// @ApiBearerAuth()
@Controller('site-project')
// @UseInterceptors(LoggerInterceptor)
// @UseGuards(AuthGuard('jwt'))
export class SiteProjectController {
constructor(private readonly siteProjectService: SiteProjectService) {}
  @Post()
  @ApiOkResponse({ type: ResponseSiteProjectDto })
  @ApiOperation({ summary: '添加项目' })
  create(@Body() createSiteProjectDto: CreateSiteProjectDto) {
    return this.siteProjectService.create(createSiteProjectDto);
  }

  @Get()
  @ApiOkResponse({ type: ResponseSiteProjectDto })
  @ApiOperation({ summary: '获取列表' })
  findAll(@Query() params:ParamsSiteProjectDto) {
    return this.siteProjectService.findAll(params);
  }

  @Get(':id')
  @ApiOkResponse({ type: ResponseSiteProjectDto })
  @ApiOperation({ summary: '获取项目详情' })
  findOne(@Param('id') id: string) {
    return this.siteProjectService.findOne(id);
  }

  @Patch(':id')
  @ApiOkResponse({ type: ResponseSiteProjectDto })
  @ApiOperation({ summary: '更新项目' })
  update(@Param('id') id: string, @Body() updateSiteProjectDto: UpdateSiteProjectDto) {
    return this.siteProjectService.update(id, updateSiteProjectDto);
  }

  @Delete(':id')
  @ApiOkResponse({ type: ResponseSiteProjectDto })
  @ApiOperation({ summary: '软删除项目' })
  remove(@Param('id') id: string, @Body() updateSiteProjectDto: UpdateSiteProjectDto) {
    return this.siteProjectService.update(id, updateSiteProjectDto);
    // return this.siteProjectService.remove(+id);
  }
}
