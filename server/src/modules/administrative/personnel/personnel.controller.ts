import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { PersonnelService } from './personnel.service';
import { CreatePersonnelDto } from './dto/create-personnel.dto';
import { UpdatePersonnelDto } from './dto/update-personnel.dto';
import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import { ResponseMessageDto } from '@/modules/administrative/message/dto/response-message.dto';
import { ParamsPersonnelDto } from './dto/params-personnel.dto';

@Controller('administrative/personnel')
export class PersonnelController {
  constructor(private readonly personnelService: PersonnelService) {}

  @Post()
  create(@Body() createPersonnelDto: CreatePersonnelDto) {
    return this.personnelService.create(createPersonnelDto);
  }

  @Get()
  @ApiOkResponse({ type: ResponseMessageDto })
  @ApiOperation({ summary: '获取人员列表' })
  findAll(@Query() params: ParamsPersonnelDto) {
    return this.personnelService.findAll(params);
  }

  @Get(':id')
  @ApiOkResponse({ type: ResponseMessageDto })
  @ApiOperation({ summary: '获取人员详情' })
  findOne(@Param('id') id: string) {
    return this.personnelService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updatePersonnelDto: UpdatePersonnelDto) {
    return this.personnelService.update(+id, updatePersonnelDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.personnelService.remove(+id);
  }
}
