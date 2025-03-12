/*
 * @Author: 白雾茫茫丶<baiwumm.com>
 * @Date: 2024-08-15 11:06:40
 * @LastEditors: 白雾茫茫丶<baiwumm.com>
 * @LastEditTime: 2024-08-26 09:05:30
 * @Description: 国际化模块接口
 */
import { request } from '@/service/request';

const baseURL = '/purchases';

export const getPurchases = (params: any) =>
  request<Api.Common.PaginatingQueryRecord<Api.Purchase.PurchaseList>>({
    url: baseURL,
    method: 'get',
    params,
  });
export const createPurchases = (body: any) =>
  request<any>({
    url: baseURL,
    method: 'post',
    data: body,
  });

/**
 * @param {Api.SystemManage.SaveInternalization} body
 * @description: 更新国际化
 */
export const updatePurchases = ({ id, ...body }: any) =>
  request<any>({
    url: `${baseURL}/${id}`,
    method: 'patch',
    data: body,
  });
/**
 * @param {Api.SystemManage.SaveInternalization} body
 * @description: 更新国际化
 */
export const deletePurchases = (id: any) =>
  request<any>({
    url: `${baseURL}/${id}`,
    method: 'delete',
  });
