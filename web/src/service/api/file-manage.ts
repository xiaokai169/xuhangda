import { request } from '@/service/request';

const baseURL = '/files';

export const getFilesList = (path: string) =>
  request<any>({
    url: `${baseURL}/traverse?path=${path}`,
  });
