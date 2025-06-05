import * as path from 'path';
import { ForbiddenException } from '@nestjs/common';

export class FileSanitizer {
  /**
   * 安全处理文件名（优化：更严格的非法字符过滤）
   */
  static sanitizeFileName(input: string): string {
    return input
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '') // 去除变音符号
      .replace(/[^\w\s.-]/g, '_') // 仅保留字母、数字、下划线、空格、点、短横线
      .replace(/\.\./g, '') // 防止双点（路径遍历）
      .replace(/\s+/g, '_') // 空格转下划线
      .substring(0, 100) // 限制长度
      .replace(/^[._]+/, ''); // 避免以点或下划线开头（可能隐藏文件）
  }

  /**
   * 防止路径遍历攻击（优化：使用绝对路径校验）
   */
  static preventPathTraversal(input: string, baseDir: string): string {
    const resolvedInput = path.resolve(baseDir, input);
    if (!resolvedInput.startsWith(path.resolve(baseDir))) {
      throw new ForbiddenException('Path traversal attempt');
    }
    return resolvedInput;
  }
}