// src/purchase/purchase.controller.ts
import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseUUIDPipe, Query, Res, UseGuards, UseInterceptors, UploadedFile,
} from '@nestjs/common';
import { PurchaseService } from './purchase.service';
import { CreatePurchaseDto } from './dto/create-purchase.dto';
import { UpdatePurchaseDto } from './dto/update-purchase.dto';
import { ParamsEmployeeDto } from '@/modules/employee/dto/params-employee.dto';
import { Response } from 'express';
import { AuthGuard } from '@nestjs/passport';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiBody, ApiConsumes, ApiHeader, ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import { FileUploadDto, SingleFileResponseDto } from '@/modules/file-upload/dto';
import { ResponseEmployeetDto } from '@/modules/employee/dto/resource-employee.dto';
import { User } from '@/common/decorators/user.decorator';
import { ParamsPurchaseDto } from '@/modules/purchase/dto/params-purchase.dto';

@Controller('purchases')
@ApiHeader({
  name: 'Authorization',
  required: true,
  description: 'token令牌',
})
@UseGuards(AuthGuard('jwt'))
export class PurchaseController {
  constructor(private readonly purchaseService: PurchaseService) {}

  // 创建采购记录
  @Post()
  create(@Body() createPurchaseDto: CreatePurchaseDto) {
    return this.purchaseService.create(createPurchaseDto);
  }

  // 获取所有采购记录
  @Get()
  findAll(@Query() params:ParamsPurchaseDto) {
    return this.purchaseService.findAll(params);
  }
  // 获取所有采购记录
  @Get('/findAllTotal')
  findAllTotal(@Query() params:ParamsPurchaseDto) {
    return this.purchaseService.findAllTotal(params);
  }
  @Get('/excel')
  async exportWorkers(@Query() params:ParamsEmployeeDto,@Res() res: Response) {
    // 模拟从数据库查询数据（替换为实际数据库查询）

    const buffer:any= await this.purchaseService.exportWorkersToExcel(params);
    res.set({
      'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'Content-Disposition': 'attachment; filename=workers.xlsx',
      'Content-Length': buffer.length
    });
    res.end(buffer);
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
    return this.purchaseService.importAll(file,user.orgId)
  }
  // 根据ID查询单个采购记录
  @Get(':id')
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.purchaseService.findOne(id);
  }

  // 更新采购记录
  @Patch(':id')
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updatePurchaseDto: UpdatePurchaseDto,
  ) {
    return this.purchaseService.update(id, updatePurchaseDto);
  }

  // 删除采购记录
  @Delete(':id')
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.purchaseService.remove(id);
  }
}