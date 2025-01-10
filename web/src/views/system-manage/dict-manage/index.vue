<script setup lang="tsx">
import { Button, Popconfirm, Space, Tag, Switch } from 'ant-design-vue';
import { ref } from 'vue';

import { INTERNALIZATION, MENU } from '@/enum/auth';
import { useAuth } from '@/hooks/business/auth';
import { useTable, useTableOperate, useTableScroll } from '@/hooks/common/table';
import { delDict, getDict, getDictType,updateDict } from '@/service/api';

import HeaderSearch from './modules/header-search.vue';
import OperateDrawer from './modules/operate-drawer.vue';
import { I18N_COMMON } from '@/enum/i18n';
import { $t } from '@/locales';
import dayjs from 'dayjs';
const typeList = ref<any>([])
const getDictTypeFn = async () => {
  const res = await getDictType()
  typeList.value = res?.data?.records || []
}
getDictTypeFn();
// 权限钩子函数
const { hasAuth } = useAuth();

const { tableWrapperRef, scrollConfig } = useTableScroll(1000);

// 编辑的数据
const editingData = ref<Api.SystemManage.SaveDict | null>(null);

enum Status {
  "启用",
  "禁用"
}
const handleSwitchChange = (record:any, checked:any) => {
      // 根据行数据和新的开关状态更新数据
      let body:any = {
        id:record.id,
        is_enabled:checked,
      }
      record.loading =true;
      updateDict(body).then(({ error }) => {
      if (!error) {
          record.is_enabled = checked;
          window.$message?.success($t(`common.editSuccess`));
        }
      })
      .finally(() => {
        record.loading =false;

      });

    };
const {
  columns,
  columnChecks,
  data,
  getData,
  getDataByPage,
  loading,
  searchParams,
  updateSearchParams,
  resetSearchParams,
} = useTable({
  apiFn: getDict,
  apiParams: {
    name: '',
    type: '',
    code: '',
    current: 1,
    size: 1000,
  },
  columns: () => [
    {
      key: 'name',
      dataIndex: 'name',
      title: '字典名称',
      align: 'center',
    },
    {
      key: 'typeName',
      dataIndex: 'typeName',
      title: '字典类型',
      align: 'center',
    },
    {
      key: 'code',
      dataIndex: 'code',
      title: '字典编码',
      align: 'center',
    },
    {
      key: 'is_enabled',
      title: '是否启用',
      dataIndex: 'is_enabled',
      align: 'center',
      customRender: ({record}) => (
        <Switch v-model:checked={record.is_enabled}
       onChange={(checked) => handleSwitchChange(record, checked)}
       loading={record.loading}
        checked-children="启用"
          un-checked-children="禁用"
          checked-value="1"
          un-checked-value="2"></Switch>
      ),
    },
    {
      key: 'createdAt',
      dataIndex: 'createdAt',
      title: '创建时间',
      align: 'center',
      customRender: ({ text }) => dayjs(text).format('YYYY-MM-DD HH:mm:ss'),

    },
    {
      key: 'updatedAt',
      dataIndex: 'updatedAt',
      title: '更新时间',
      align: 'center',
      customRender: ({ text }) => dayjs(text).format('YYYY-MM-DD HH:mm:ss'),

    },
    {
      key: 'operate',
      title: '操作',
      align: 'center',
      width: 130,
      fixed: 'right',
      customRender: ({ record }) => (
        <div class="flex-center gap-8px">
          {hasAuth(MENU.EDIT) ? (
            <Button type="primary" ghost size="small" onClick={() => edit(record)}>
              编辑
            </Button>
          ) : null}
          {hasAuth(MENU.DELETE) ? (
            <Popconfirm title={$t(I18N_COMMON.CONFIRM_DELETE)} onConfirm={() => handleDelete(record.id)}>
              <Button danger size="small">
                {$t(I18N_COMMON.DELETE)}
              </Button>
            </Popconfirm>
          ) : null}
        </div>
      ),
    },
  ],
});

const { drawerVisible, operateType, handleAdd, checkedRowKeys, handleEdit, onDeleted } = useTableOperate(data, getData);


const edit = (record: any) => {
  editingData.value = record;
  handleEdit(record.id);
};
const handleDelete = async (id: any) =>
  await delDict({ id }).then(({ error }) => {
    if (!error) {
      onDeleted();
    }
  });
</script>

<template>
  <PageContainer>
    <!-- 顶部搜索 -->
    <template #header>
      <HeaderSearch v-model:model="searchParams" :update-search-params="updateSearchParams" @reset="resetSearchParams"
        :typeList="typeList" @search="getDataByPage" />
    </template>
    <!-- 右侧操作区 -->
    <template #extra>
      <TableHeaderOperation v-model:columns="columnChecks" :disabled-delete="checkedRowKeys.length === 0"
        :loading="loading" :add-btn="hasAuth(INTERNALIZATION.ADD)" @add="handleAdd" @refresh="getData" />
    </template>
    <!-- 表格 -->
    <ATable ref="tableWrapperRef" :columns="columns" :data-source="data" size="small" :scroll="scrollConfig"
      :loading="loading" row-key="id" :pagination="false" class="h-full" />
    <!-- 操作抽屉 -->
    <OperateDrawer v-model:visible="drawerVisible" :operate-type="operateType" :row-data="editingData"
      :typeList="typeList" :data-source="data" @submitted="getDataByPage" />
  </PageContainer>
</template>
