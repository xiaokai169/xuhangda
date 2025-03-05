/*
 * @Author: 白雾茫茫丶<baiwumm.com>
 * @Date: 2024-08-15 11:06:40
 * @LastEditors: 白雾茫茫丶<baiwumm.com>
 * @LastEditTime: 2024-08-26 09:05:30
 * @Description: 国际化模块接口
 */
import { request } from '@/service/request';

const baseURL = '/project-log';

/**
 * @param {Api.Project.ParamsProject} params
 * @description: 获取项目列表
 */
export const getProjectLogList = (params?: any) =>
  request<any>({
    url: baseURL,
    params,
  });

/**
 * @param {Api.Company.CreateCompany} body
 * @description: 创建项目
 */
export const createProjectLog = (body: any) =>
  request<any>({
    url: baseURL,
    method: 'post',
    data: body,
  });

/**
 * @param {Api.Company.CreateCompany} body
 * @description: 更新项目
 */
export const updateProjectLog = ({ id, ...body }: any) =>
  request<any>({
    url: `${baseURL}/${id}`,
    method: 'patch',
    data: body,
  });
/**
 * @param {Api.Company.CreateCompany} body
 * @description: 更新项目
 */
export const getProjectLogDetail = (id: string) =>
  request<any>({
    url: `${baseURL}/${id}`,
    method: 'get',
  });
/**
 * @param {Api.Common.ColumnId} body
 * @description: 删除项目
 */
// export const delProject = (id: any) =>
//   request<Api.Company.CreateCompany>({
//     url: `${baseURL}/${id}`,
//     method: 'delete',
//   });
