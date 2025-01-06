import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { OaProjectService } from './oa_project.service';
import { CreateOaProjectDto } from './dto/create-oa_project.dto';
import { UpdateOaProjectDto } from './dto/update-oa_project.dto';

@Controller('oa-project')
export class OaProjectController {
  constructor(private readonly oaProjectService: OaProjectService) {}

  @Post()
  create(@Body() createOaProjectDto: CreateOaProjectDto) {
    return this.oaProjectService.create(createOaProjectDto);
  }

  @Get()
  findAll() {
    return this.oaProjectService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.oaProjectService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateOaProjectDto: UpdateOaProjectDto) {
    return this.oaProjectService.update(+id, updateOaProjectDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.oaProjectService.remove(+id);
  }
}
