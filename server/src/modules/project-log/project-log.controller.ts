import { Controller, Get, Post, Body, Patch, Param, Delete, UseInterceptors, Query } from '@nestjs/common';
import { ProjectLogService } from './project-log.service';
import { CreateProjectLogDto } from './dto/create-project-log.dto';
import { UpdateProjectLogDto } from './dto/update-project-log.dto';
import { SerializeInterceptor } from '@/utils/interceptors/serialize.interceptor';
import { LogFlatDto } from '@/modules/project-log/dto/log-flag.dto';

@Controller('project-log')
export class ProjectLogController {
  constructor(private readonly projectLogService: ProjectLogService) {}

  @Post()
  create(@Body() params: CreateProjectLogDto) {
    console.log(params);
    return this.projectLogService.create(params);
  }

  @Get()
  @UseInterceptors(new SerializeInterceptor(LogFlatDto))
  findAll(@Query() params:any) {
    console.log(params);
    return this.projectLogService.findAll(params);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.projectLogService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateProjectLogDto: UpdateProjectLogDto) {
    return this.projectLogService.update(+id, updateProjectLogDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.projectLogService.remove(+id);
  }

}
