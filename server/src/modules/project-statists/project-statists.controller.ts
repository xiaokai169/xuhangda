import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ProjectStatistsService } from './project-statists.service';
import { CreateProjectStatistDto } from './dto/create-project-statist.dto';
import { UpdateProjectStatistDto } from './dto/update-project-statist.dto';
import { Cron } from '@nestjs/schedule';

@Controller('project-statists')
export class ProjectStatistsController {
  constructor(private readonly projectStatistsService: ProjectStatistsService) {}

  @Post()
  create(@Body() createProjectStatistDto: CreateProjectStatistDto) {
    return this.projectStatistsService.create(createProjectStatistDto);
  }
  @Get('statistics/:id')
  getStatistics(@Param('id') id: string) {
    return this.projectStatistsService.getStatis(id)
  }
  // 每天 23:30:00 执行（北京时间）
  @Cron('30 23 * * *', {
    timeZone: 'Asia/Shanghai', // 设置时区
  })
  @Get('getStatisticsList')
  getStatisticsList() {
    return this.projectStatistsService.getStatisticsList()
  }
  @Get()
  findAll() {
    return this.projectStatistsService.findAll();
  }
  @Get('findProjectsAll')
  findProjectsAll() {
    return this.projectStatistsService.findProjectsAll();
  }
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.projectStatistsService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateProjectStatistDto: UpdateProjectStatistDto) {
    return this.projectStatistsService.update(+id, updateProjectStatistDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.projectStatistsService.remove(+id);
  }
}
