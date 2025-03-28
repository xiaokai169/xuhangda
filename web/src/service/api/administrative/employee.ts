/*
 * @Author: 白雾茫茫丶<baiwumm.com>
 * @Date: 2024-08-15 11:06:40
 * @LastEditors: 白雾茫茫丶<baiwumm.com>
 * @LastEditTime: 2024-08-26 09:05:30
 * @Description: 国际化模块接口
 */
import axios from 'axios';

import { request } from '@/service/request';
const baseURL = '/employee';

/**
 * @param {Api.Employee.ParamsEmployee} params
 * @description: 获取项目列表
 */
export const getEmployeetList = (params?: Api.Employee.ParamsEmployee) =>
  request<Api.Common.PaginatingQueryRecord<Api.Employee.ResourceEmployee>>({
    url: baseURL,
    params,
  });
/**
 * @param {Api.Employee.ParamsEmployee} params
 * @description: 获取项目列表
 */
export const exportFile = (params?: Api.Employee.ParamsEmployee) =>
  request({
    url: `${baseURL}/excel`,
    params,
    responseType: 'blob',
  });
/**
 * @param {Api.Employee.CreateEmployee} body
 * @description: 创建项目
 */
export const createEmployee = (body: Api.Employee.CreateEmployee) =>
  request<Api.Employee.ResourceEmployee[]>({
    url: baseURL,
    method: 'post',
    data: body,
  });

/** @description: 上传图片 */
export const importEmployee = (file: any, params: FormData, onProgress: any) =>
  request({
    url: `${baseURL}/import`,
    method: 'post',
    data: params,
    headers: {
      'Content-Type': 'multipart/form-data',
    },
    onUploadProgress: (e: any) => {
      // 3. 更新进度（百分比）
      onProgress({ percent: (e.loaded / e.total) * 100 }, file);
    },
  });
/**
 * @param {Api.Employee.CreateEmployee} body
 * @description: 更新项目
 */
export const updateEmployee = ({ id, ...body }: Api.Employee.EditEmployee) =>
  request<Api.Employee.CreateEmployee>({
    url: `${baseURL}/${id}`,
    method: 'patch',
    data: body,
  });
/**
 * @param {Api.Employee.CreateEmployee} body
 * @description: 获取详情
 */
export const getEmployeeDetail = (id: string) =>
  request<Api.Employee.CreateEmployee>({
    url: `${baseURL}/${id}`,
  });
/**
 * @param {Api.Common.ColumnId} body
 * @description: 删除项目
 */
export const delEmployee = (id: string) =>
  request<Api.Employee.CreateEmployee>({
    url: `${baseURL}/${id}`,
    method: 'delete',
  });
