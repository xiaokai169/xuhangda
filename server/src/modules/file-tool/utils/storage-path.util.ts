import * as path from 'path';
import { FileSanitizer } from './file-sanitizer.util';
import dayjs from 'dayjs';

export class StoragePath {
  /**
   * 获取文件存储路径（优化：明确传入基础目录）
   */
  static getFilePath(
    options: {
      fileType: string;
      fileName: string;
      userId?: string;
      subDir?: string;
    },
    basePath: string,
  ): string {
    const dateStamp = dayjs(new Date()).format('YYYY-MM-DD');
    const fileTypeDir = `${options.fileType}s`; // 例如：pdf → pdfs
    const sanitizedFileName = FileSanitizer.sanitizeFileName(options.fileName);

    const pathSegments = [
      basePath,
      fileTypeDir,
      dateStamp,
      ...(options.userId ? [`user_${options.userId}`] : []),
      ...(options.subDir ? [options.subDir] : []),
      sanitizedFileName,
    ];

    // 使用 FileSanitizer 校验路径防止遍历
    return FileSanitizer.preventPathTraversal(
      path.join(...pathSegments),
      basePath,
    );
  }
}