/*
 * @Author: 白雾茫茫丶<baiwumm.com>
 * @Date: 2024-08-15 11:06:40
 * @LastEditors: 白雾茫茫丶<baiwumm.com>
 * @LastEditTime: 2024-08-26 09:05:30
 * @Description: 国际化模块接口
 */
import { request } from '@/service/request';

const baseURL = '/system/dictionary';

/**
 * @param {Api.SystemManage.ParamsDict} params
 * @description: 获取字典表列表
 */
export const getDict = (params?: Api.SystemManage.ParamDict) =>
  request<Api.Common.PaginatingQueryRecord<Api.SystemManage.ResourceDict>>({
    url: baseURL,
    params,
  });
// export const getDictTypeDict = (params?: Api.SystemManage.ParamDict) =>
//   request<Api.Common.PaginatingQueryRecord<Api.SystemManage.ResourceDict>>({
//     url: baseURL,
//     params,
//   });
/**
 * @param {Api.SystemManage.SaveDict} body
 * @description: 创建字典类型
 */
export const createDict = (body: Api.SystemManage.SaveDict) =>
  request<Api.SystemManage.ResourceDict>({
    url: baseURL,
    method: 'post',
    data: body,
  });

/**
 * @param {Api.SystemManage.SaveDict} body
 * @description: 更新国际化
 */
export const updateDict = ({ id, ...body }: Api.SystemManage.SaveDict) =>
  request<Api.SystemManage.SaveDict>({
    url: `${baseURL}/${id}`,
    method: 'patch',
    data: body,
  });

/**
 * @param {Api.Common.ColumnId} body
 * @description: 删除国际化
 */
export const delDict = ({ id }: Api.Common.ColumnId) =>
  request<Api.SystemManage.ResourceDict>({
    url: `${baseURL}/${id}`,
    method: 'delete',
  });
