import {
  Controller,
  Post,
  UseGuards,
  Get,
  Query,
  StreamableFile,
  Header,
  Res,
  Body,
  BadRequestException,
  NotFoundException,
  ForbiddenException,
  InternalServerErrorException,
  UseInterceptors,
  UploadedFile,
} from '@nestjs/common';
import { FileToolService } from './file-tool.service';
import { AuthGuard } from '@nestjs/passport';
import { Response } from 'express';
import { createReadStream } from 'fs';
import { FileOptions } from './interfaces/file-options.interface';
import { User } from '../auth/user.decorator';
import * as path from 'node:path';
import { FileInterceptor } from '@nestjs/platform-express';

@Controller('files')
export class FileToolController {
  constructor(private readonly fileToolService: FileToolService) {}

  /**
   * 保存生成的文件（优化：使用文件拦截器接收文件）
   */
  @Post('save')
  @UseGuards(AuthGuard('jwt'))
  @UseInterceptors(FileInterceptor('saveFile')) // 接收名为"file"的文件字段
  async saveFile(
    @UploadedFile() file: Express.Multer.File,
    @Body() meta: Omit<FileOptions, 'buffer' | 'fileName'>, // 从请求体接收元数据（排除buffer和fileName）
  ) {
    if (!file) {
      throw new BadRequestException('No file uploaded');
    }

    const options: FileOptions = {
      ...meta,
      buffer: file.buffer,
      fileName: file.originalname, // 从上传文件获取原始文件名
    };
    return this.fileToolService.saveGeneratedFile(options);
  }

  /**
   * 下载文件（优化：使用 StreamableFile 规范响应）
   */
  @Get('download')
  @UseGuards(AuthGuard('jwt'))
  async downloadFile(
    @Query('filePath') filePath: string,
    @User() user: any,
    @Res({ passthrough: true }) res: Response, // 允许手动设置响应头
  ): Promise<StreamableFile> {
    if (!filePath) {
      throw new BadRequestException('Missing filePath parameter');
    }

    const validatedPath = this.fileToolService.validateFilePath(filePath);

    // 检查用户权限
    if (!this.isOwner(validatedPath, user.id)) {
      throw new ForbiddenException('Unauthorized access to file');
    }

    // 确保文件存在
    await this.fileToolService.assertFileExists(validatedPath);

    // 设置响应头
    const fileName = path.basename(validatedPath);
    res.set({
      'Content-Type': 'application/octet-stream',
      'Content-Disposition': `attachment; filename="${encodeURIComponent(fileName)}"`, // 处理特殊字符编码
    });

    // 返回文件流
    return new StreamableFile(createReadStream(validatedPath));
  }

  /**
   * 获取文件URL
   */
  @Post('url')
  @UseGuards(AuthGuard('jwt'))
  async getFileUrl(
    @Body('filePath') filePath: string,
    @User() user: any,
  ) {
    const validatedPath = this.fileToolService.validateFilePath(filePath);

    if (!this.isOwner(validatedPath, user.id)) {
      throw new ForbiddenException('Unauthorized access to file');
    }

    await this.fileToolService.assertFileExists(validatedPath);

    return { url: this.fileToolService.getFileUrl(validatedPath) };
  }

  /**
   * 检查用户是否是文件所有者（优化：更严格的路径匹配）
   */
  private isOwner(filePath: string, userId: string): boolean {
    // 路径格式应为：/generated-files/<type>s/yyyy-MM-dd/user_<userId>/...
    const userSegment = `user_${userId}`;
    const pathSegments = path.normalize(filePath).split(path.sep);
    return pathSegments.includes(userSegment);
  }
}