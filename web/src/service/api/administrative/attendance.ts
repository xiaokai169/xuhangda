/*
 * @Author: 白雾茫茫丶<baiwumm.com>
 * @Date: 2024-08-15 11:06:40
 * @LastEditors: 白雾茫茫丶<baiwumm.com>
 * @LastEditTime: 2024-08-26 09:05:30
 * @Description: 国际化模块接口
 */
import { request } from '@/service/request';

const baseURL = '/attendance';

/**
 * @param {Api.Attendance.ParamsAttendance} params
 * @description: 获取项目列表
 */
export const getAttendancetList = (params?: any) =>
  request<Api.Attendance.ResourceAttendance[]>({
    url: baseURL,
    params,
  });
/**
 * @param {Api.Attendance.ParamsAttendance} params
 * @description: 获取项目列表
 */
export const getAttendanceDetail = (params?: any) =>
  request<any>({
    url: `${baseURL}/detail`,
    params,
  });
/**
 * @param {Api.Attendance.CreateAttendance} body
 * @description: 创建项目
 */
export const createAttendance = (body: Api.Attendance.CreateAttendance[]) =>
  request<any>({
    url: baseURL,
    method: 'post',
    data: body,
  });

/**
 * @param {Api.Attendance.CreateAttendance} body
 * @description: 更新项目
 */
export const updateAttendance = (body: Api.Attendance.EditAttendance[]) =>
  request<Api.Attendance.CreateAttendance>({
    url: `${baseURL}`,
    method: 'patch',
    data: body,
  });
/**
 * @param {Api.Attendance.CreateAttendance} body
 * @description: 获取详情
 */
export const getAttendanceAll = (id: string, day: any) =>
  request<any>({
    url: `${baseURL}/${id}/${day}`,
  });
/**
 * @param {Api.Common.ColumnId} body
 * @description: 删除项目
 */
export const delAttendance = (id: string) =>
  request<Api.Attendance.CreateAttendance>({
    url: `${baseURL}/${id}`,
    method: 'delete',
  });
  export const ExportAttendanceRecordsMonth = (params?:any) =>
    request({
      url: `${baseURL}/ExportAttendanceRecordsMonth`,
      params,
    responseType: 'blob',
    });