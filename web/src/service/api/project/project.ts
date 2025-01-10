/*
 * @Author: 白雾茫茫丶<baiwumm.com>
 * @Date: 2024-08-15 11:06:40
 * @LastEditors: 白雾茫茫丶<baiwumm.com>
 * @LastEditTime: 2024-08-26 09:05:30
 * @Description: 国际化模块接口
 */
import { request } from '@/service/request';

const baseURL = '/site-project';

/**
 * @param {Api.Project.ParamsProject} params
 * @description: 获取项目列表
 */
export const getProjectList = (params?: Api.Project.ParamsProject) =>
  request<Api.Common.PaginatingQueryRecord<Api.Project.ResourceProject>>({
    url: baseURL,
    params,
  });

/**
 * @param {Api.Company.CreateCompany} body
 * @description: 创建字典类型
 */
export const createProjectList = (body: Api.Company.CreateCompany) =>
  request<Api.Company.CompanyList>({
    url: baseURL,
    method: 'post',
    data: body,
  });

/**
 * @param {Api.Company.CreateCompany} body
 * @description: 更新国际化
 */
export const updateProject = ({ id, ...body }: Api.Company.EditCompany) =>
  request<Api.Company.CreateCompany>({
    url: `${baseURL}/${id}`,
    method: 'patch',
    data: body,
  });

/**
 * @param {Api.Common.ColumnId} body
 * @description: 删除国际化
 */
export const delProject = ({ id }: Api.Common.ColumnId) =>
  request<Api.Company.CreateCompany>({
    url: `${baseURL}/${id}`,
    method: 'delete',
  });
