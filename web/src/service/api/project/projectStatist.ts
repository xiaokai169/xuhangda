/*
 * @Author: 白雾茫茫丶<baiwumm.com>
 * @Date: 2024-08-15 11:06:40
 * @LastEditors: 白雾茫茫丶<baiwumm.com>
 * @LastEditTime: 2024-08-26 09:05:30
 * @Description: 国际化模块接口
 */
import { request } from '@/service/request';

const baseURL = '/project-statists';

/**
 * @param {Api.Project.ParamsProject} params
 * @description: 获取项目列表
 */
export const getProjectStatisList = (params?: any) =>
  request<any>({
    url: baseURL,
    params,
  });
