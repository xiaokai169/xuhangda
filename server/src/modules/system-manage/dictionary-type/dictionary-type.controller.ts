import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { DictionaryTypeService } from './dictionary-type.service';
import { CreateDictionaryTypeDto } from './dto/create-dictionary-type.dto';
import { UpdateDictionaryTypeDto } from './dto/update-dictionary-type.dto';
import { ParamsDictionaryTypeDto } from './dto/params-dictionary-type.dto';
import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import { ResponseInternalizationDto } from '@/modules/system-manage/internalization/dto/response-internalization.dto';

@Controller('/system/dictionary-type')
export class DictionaryTypeController {
  constructor(private readonly dictionaryTypeService: DictionaryTypeService) {}

  @Post()
  @ApiOperation({ summary: '创建字典类型' })
  create(@Body() createDictionaryTypeDto: CreateDictionaryTypeDto) {
    return this.dictionaryTypeService.create(createDictionaryTypeDto);
  }

  @Get()
  @ApiOperation({ summary: '查询字典列表' })
  findAll(@Query() params: ParamsDictionaryTypeDto){
    return this.dictionaryTypeService.findAll(params);
  }

  @Get(':id')
  @ApiOperation({ summary: '根据id查询字典类型' })
  findOne(@Param('id') id: string) {
    return this.dictionaryTypeService.findOne(+id);
  }

  @Patch(':id')
  @ApiOperation({ summary: '修改字典类型' })
  update(@Param('id') id: string, @Body() updateDictionaryTypeDto: UpdateDictionaryTypeDto) {
    return this.dictionaryTypeService.update(+id, updateDictionaryTypeDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: '删除字典类型'})
  remove(@Param('id') id: string) {
    return this.dictionaryTypeService.remove(+id);
  }
}
