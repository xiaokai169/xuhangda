/*
 * @Author: 白雾茫茫丶<baiwumm.com>
 * @Date: 2024-08-15 11:06:40
 * @LastEditors: 白雾茫茫丶<baiwumm.com>
 * @LastEditTime: 2024-08-26 09:05:30
 * @Description: 国际化模块接口
 */
import { request } from '@/service/request';

const baseURL = '/system/dictionary-type';

/**
 * @param {Api.SystemManage.DictType} params
 * @description: 获取字典表列表
 */
export const getDictType = (params?: Api.SystemManage.DictType) =>
  request<Api.Common.PaginatingQueryRecord<Api.SystemManage.ResourceDictType>>({
    url: baseURL,
    params,
  });

/**
 * @param {Api.SystemManage.SaveInternalization} body
 * @description: 创建字典类型
 */
export const createDictType = (body: Api.SystemManage.SaveDictType) =>
  request<Api.SystemManage.Internalization>({
    url: baseURL,
    method: 'post',
    data: body,
  });

/**
 * @param {Api.SystemManage.SaveInternalization} body
 * @description: 更新国际化
 */
export const updateDictType = ({ id, ...body }: Api.SystemManage.SaveDictType) =>
  request<Api.SystemManage.SaveDictType>({
    url: `${baseURL}/${id}`,
    method: 'patch',
    data: body,
  });

/**
 * @param {Api.Common.ColumnId} body
 * @description: 删除国际化
 */
export const delDictType = ({ id }: Api.Common.ColumnId) =>
  request<Api.SystemManage.DictType>({
    url: `${baseURL}/${id}`,
    method: 'delete',
  });
