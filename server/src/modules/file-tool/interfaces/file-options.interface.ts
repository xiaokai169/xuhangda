export interface FileOptions {
  fileType: string; // 文件类型 (pdf, excel, image 等)
  fileName: string; // 原始文件名（从上传文件获取）
  userId?: string; // 用户ID（可选）
  subDir?: string; // 子目录（可选）
  buffer: Buffer; // 文件内容（从上传文件获取）
}