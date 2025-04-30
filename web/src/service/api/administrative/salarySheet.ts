/*
 * @Author: 白雾茫茫丶<baiwumm.com>
 * @Date: 2024-08-15 11:06:40
 * @LastEditors: 白雾茫茫丶<baiwumm.com>
 * @LastEditTime: 2024-08-26 09:05:30
 * @Description: 国际化模块接口
 */
import { request } from '@/service/request';

const baseURL = '/salary-sheet';

export const getSalaryList = (params?: any) =>
  request<Api.Common.PaginatingQueryRecord<Api.Attendance.SalaryType>>({
    url: baseURL,
    params,
  });
// export const getSalaryExportFile = (params?: any) =>
//   request<Api.Common.PaginatingQueryRecord<Api.Attendance.SalaryType>>({
//     url: `${baseURL}/export_file`,
//     params,
//   });
export const getSalaryExportFile = (params?: any) =>
  request({
    url: `${baseURL}/export_file`,
    params,
    responseType: 'blob',
  });
