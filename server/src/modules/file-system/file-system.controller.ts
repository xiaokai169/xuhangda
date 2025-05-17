// src/file-system/file-system.controller.ts
import { Controller, Get, Query } from '@nestjs/common';
import { FileSystemService } from './file-system.service';

@Controller('files')
export class FileSystemController {
  constructor(private readonly fileSystemService: FileSystemService) {}

  @Get('traverse')
  async traverseRoot(@Query() param: { path: string }) {
    return this.fileSystemService.traverseDirectory(param.path); // 指定目标目录
  }
}