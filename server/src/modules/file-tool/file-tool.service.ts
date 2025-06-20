import {
  ForbiddenException,
  Injectable,
  InternalServerErrorException,
  Logger,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import * as path from 'path';
import { StoragePath } from './utils/storage-path.util';
import { Cron, CronExpression } from '@nestjs/schedule';
import { FileSanitizer } from './utils/file-sanitizer.util';
import * as fs from 'fs';
import * as fsp from 'fs/promises';
import { FileOptions } from './interfaces/file-options.interface';
import { responseMessage } from '@/utils';

@Injectable()
export class FileToolService {
  private readonly logger = new Logger(FileToolService.name);
  private readonly storageRoot = path.join(process.cwd(), 'upload');

  constructor() {
    this.initStorageDir(); // 服务启动时初始化存储目录
  }

  /**
   * 初始化存储目录（新增：自动创建基础目录）
   */
  private async initStorageDir(): Promise<void> {
    try {
      await fsp.mkdir(this.storageRoot, { recursive: true });
      this.logger.log(`Storage root initialized at: ${this.storageRoot}`);
    } catch (error) {
      this.logger.error('Failed to initialize storage directory', error);
      throw new InternalServerErrorException('Storage initialization failed');
    }
  }

  /**
   * 获取存储根目录路径
   */
  getBasePath(): string {
    return this.storageRoot;
  }

  /**
   * 检查文件是否存在
   */
  async assertFileExists(filePath: string): Promise<void> {
    try {
      await fsp.access(filePath, fs.constants.F_OK);
    } catch (error) {
      if (error.code === 'ENOENT') {
        throw new NotFoundException('File not found');
      }
      throw new InternalServerErrorException('Error accessing file');
    }
  }

  async deleteFile(filePath: string): Promise<CommonType.Response<any>> {
    try {
      const fullPath = path.resolve(process.cwd(), filePath);
      const stat =  fs.statSync(fullPath);
      if (stat.isDirectory()) {
        const items =  fs.readdirSync(fullPath);
        await Promise.all(
          items.map(item =>
            this.deleteFile(path.join(fullPath, item))
          )
        );
         fs.rmdirSync(fullPath); // 删除空目录
      } else {
         fs.unlinkSync(fullPath); // 删除文件
      }
      return responseMessage('成功', '删除成功', 200);
    } catch (error) {
      return responseMessage('未知错误', '删除失败:未知错误', -1);
    }
  }

  async createFolder(filePath: string, folderName: string): Promise<CommonType.Response<any>> {
    try {

      const targetPath = path.join(filePath || './upload/custom/', folderName);

      const fullPath = path.resolve(process.cwd(), targetPath);
      fs.mkdirSync(fullPath); // recursive: true 支持嵌套目录

      return responseMessage('', '创建成功', 200);
    } catch (error) {
      if (error.code === 'EACCES') {
        return responseMessage('权限不足，请检查目录写入权限', '创建失败', -1);
      } else if (error.code === 'EEXIST') {
        return responseMessage('目录已存在', '创建失败:目录已存在', -1);
      } else {
        console.error(`创建目录失败: ${error.message}`);
        return responseMessage('未知错误', '创建失败:未知错误', -1);
      }
    }
  }

  /**
   * 验证文件路径安全性（优化：使用绝对路径校验）
   */
  validateFilePath(filePath: string): string {
    const resolvedPath = path.resolve(filePath);
    const resolvedBase = path.resolve(this.storageRoot);

    if (!resolvedPath.startsWith(resolvedBase)) {
      throw new ForbiddenException('File path is outside storage root');
    }

    return resolvedPath;
  }

  /**
   * 获取文件访问URL（优化：处理路径分隔符）
   */
  getFileUrl(filePath: string): string {
    const relativePath = path.relative(this.storageRoot, filePath);
    return `/upload/${relativePath.replace(/\\/g, '/')}`; // 统一使用斜杠
  }

  /**
   * 保存生成的文件（示例实现）
   */
  async saveGeneratedFile(options: FileOptions): Promise<{ path: string; url: string }> {
    if (!options.buffer || !options.fileName || !options.fileType) {
      throw new BadRequestException('Missing required file options');
    }

    const filePath = StoragePath.getFilePath(options, this.storageRoot);
    console.log(filePath);
    const dir = path.dirname(filePath);

    try {
      // 创建目录（递归）
      await fsp.mkdir(dir, { recursive: true });
      // 写入文件
      await fsp.writeFile(filePath, options.buffer);
      return { path: filePath, url: this.getFileUrl(filePath) };
    } catch (error) {
      this.logger.error(`Failed to save file: ${filePath}`, error);
      throw new InternalServerErrorException('Failed to save file');
    }
  }

  /**
   * 定时清理旧文件（示例）
   */
  @Cron(CronExpression.EVERY_DAY_AT_MIDNIGHT) // 每天凌晨执行
  async cleanOldFiles(): Promise<void> {
    const retentionDays = 30; // 保留30天内的文件
    const cutoffDate = new Date(Date.now() - retentionDays * 24 * 3600 * 1000);

    try {
      await this.deleteOldFilesRecursive(this.storageRoot, cutoffDate);
      this.logger.log('Old files cleanup completed');
    } catch (error) {
      this.logger.error('Old files cleanup failed', error);
    }
  }

  /**
   * 递归删除旧文件（辅助方法）
   */
  private async deleteOldFilesRecursive(dir: string, cutoffDate: Date): Promise<void> {
    const entries = await fsp.readdir(dir, { withFileTypes: true });

    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);

      if (entry.isDirectory()) {
        await this.deleteOldFilesRecursive(fullPath, cutoffDate);
        // 删除空目录
        try {
          await fsp.rmdir(fullPath);
        } catch (error) {
          // 目录非空，忽略
        }
      } else {
        const stat = await fsp.stat(fullPath);
        if (stat.mtime < cutoffDate) {
          await fsp.unlink(fullPath);
          this.logger.log(`Deleted old file: ${fullPath}`);
        }
      }
    }
  }
}