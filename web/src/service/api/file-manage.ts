import { request } from '@/service/request';

const baseURL = '/files';

export const getFilesList = (path: string) =>
  request<any>({
    url: `${baseURL}/traverse?path=${path}`,
  });
export const createdFolder = (path: string, folderName: string) =>
  request<any>({
    url: `${baseURL}/createFolder?filePath=${path}&folderName=${folderName}`,
  });
export const uploadFiles = (file: any, onUploadProgress?: any) =>
  request<any>({
    timeout: 300000,
    url: `${baseURL}/upload-file`, method: 'post', data: file, onUploadProgress: onUploadProgress, headers: {
      "Content-Type": 'multipart/form-data'
    }
  });
