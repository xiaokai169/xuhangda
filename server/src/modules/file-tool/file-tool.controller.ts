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
  UploadedFile, Req, ParseFilePipe, MaxFileSizeValidator, FileTypeValidator, Delete,
} from '@nestjs/common';
import { FileToolService } from './file-tool.service';
import { AuthGuard } from '@nestjs/passport';
import { Request, Response } from 'express';
import { createReadStream } from 'fs';
import { FileOptions } from './interfaces/file-options.interface';
import { User } from '../auth/user.decorator';
import * as path from 'node:path';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiBody, ApiConsumes, ApiOkResponse } from '@nestjs/swagger';
import { FileUploadDto, SingleFileResponseDto } from '@/modules/file-upload/dto';
import { responseMessage } from '@/utils';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { existsSync, mkdirSync,readdirSync } from 'fs';
// 1. 配置存储引擎
const UPLOAD_DIR = './upload/custom'; // 统一存储目录
const MAX_SIZE = 10 * 1024 * 1024; // 10MB限制
const decodeChineseFileName = (fileName: string) => {
  return Buffer.from(fileName, 'latin1').toString('utf8');
};

const storage = diskStorage({
  destination: (req, file, cb) => {
    if(req.query.path) {
      file.path = <string>req.query.path;
    }
    console.log(req.query);
    if (!existsSync(file.path||UPLOAD_DIR)) {
      mkdirSync(file.path||UPLOAD_DIR, { recursive: true });
    }
    cb(null, file.path||UPLOAD_DIR);
  },
  filename: (req, file, cb) => {
    // 解码中文文件名
    const originalName = decodeChineseFileName(file.originalname);
    const ext = extname(originalName);
    const baseName = originalName.slice(0, -ext.length);

    // 获取目录中已存在的同名文件
    const existingFiles = readdirSync(file.path||UPLOAD_DIR).filter(f =>
      f.startsWith(baseName) && f.endsWith(ext)
    );

    // 查找最大序号
    let maxNum = 0;
    existingFiles.forEach(f => {
      const match = f.match(/$(\d+)$/);
      if (match) maxNum = Math.max(maxNum, parseInt(match[1]));
    });

    // 生成新文件名（自动递增）
    const newFileName = existingFiles.length > 0
      ? `${baseName}(${maxNum + 1})${ext}`
      : `${baseName}${ext}`;
    cb(null, newFileName);
  }
});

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
   * 获取文件URL
   */
  @Delete()
  @UseGuards(AuthGuard('jwt'))
   deleteFile(
    @Query('filePath') filePath: string,
  ) {
    console.log(filePath);
    return this.fileToolService.deleteFile(filePath);
  }
  /**
   * 1.创建文件夹
   *
   * **/
  @Get('createFolder')
  // @UseGuards(AuthGuard('jwt'))
   createFolder(@Query('filePath') filePath: string,@Query('folderName') folderName: string) {
    return this.fileToolService.createFolder(filePath,folderName)
  }
  @Post('upload-file')
  @UseInterceptors(FileInterceptor('file', { storage })) // 注入存储引擎
  @ApiConsumes('multipart/form-data')
  @ApiOkResponse({ type: SingleFileResponseDto })
  @ApiBody({ description: '单个文件上传', type: FileUploadDto })
  async uploadFile(
    @UploadedFile() file: Express.Multer.File,
    @Req() req: Request
  ): Promise<CommonType.Response<SingleFileResponseDto>> {
    // 3. 动态生成访问URL
    file.originalname = Buffer.from(file.originalname, 'latin1').toString('utf8');
    file.filename = Buffer.from(file.filename, 'latin1').toString('utf8');
    const fileUrl = `/${file.filename}`;
    // 4. 返回标准化响应
    return responseMessage({
      originalname: file.originalname,
      filename: file.originalname,
      size: file.size,
      mimetype: file.mimetype,
      url: fileUrl // 包含完整访问路径
    });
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