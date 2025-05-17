// src/file-system/file-system.service.ts
import { Injectable } from '@nestjs/common';
import { promises as fs } from 'fs';
import { join, extname } from 'path';
import mime from 'mime';
import { responseMessage } from '@/utils';

@Injectable()
export class FileSystemService {
  async traverseDirectory(dirPath: string, baseDir: string = dirPath) {
    try {
      const entries = await fs.readdir(dirPath, { withFileTypes: true });
      const result = [];

      for (const entry of entries) {
        const fullPath = join(dirPath, entry.name);
        const relativePath = fullPath.replace(baseDir, '').replace(/^\//, '');
        if (entry.isDirectory()) {
          const isChildren = await fs.readdir(fullPath, { withFileTypes: true });
          result.push({
            name: entry.name,
            path: relativePath,
            type: 'directory',
            fullPath: fullPath,
            isChildren: isChildren.length > 0 ? true : false,
            // isChildren: await this.traverseDirectory(fullPath, baseDir),
          });
        } else {
          // 获取文件扩展名并识别 MIME 类型
          const ext = extname(entry.name);
          const mimeType = mime.getType(ext) || 'application/octet-stream'; // 默认类型

          result.push({
            name: entry.name,
            path: `${relativePath}`,
            fullPath: fullPath,
            type: 'file',
            size: (await fs.stat(fullPath)).size,
            mimeType, // 新增 MIME 类型字段
          });
        }
      }
      return responseMessage(result, '成功', 200);
    } catch (error) {
      // throw new Error(`遍历目录失败: ${error.message}`);
      return responseMessage(error.message, '遍历目录失败', 1);
    }
  }
}