<script setup lang="tsx">
import { Button, Popconfirm, Tag } from 'ant-design-vue';
import dayjs from 'dayjs';
import { ref } from 'vue';

import { MENU } from '@/enum/auth';
import { I18N_COMMON } from '@/enum/i18n';
import { useAuth } from '@/hooks/business/auth';
import { useTable, useTableOperate, useTableScroll } from '@/hooks/common/table';
import { $t } from '@/locales';
import { delProject, getDict, getOrganazationList, getProjectList } from '@/service/api';

// import { useAuthStore } from '@/store/modules/auth';
// import HeaderSearch from './modules/header-search.vue';
import OperateModal from './modules/operate-modal.vue';
// const authStore = useAuthStore();
// const orgId = authStore.userInfo.orgId;
// 需要用到字典
const dictList = ref<any>();
const getDictFn = async (str: string) => {
  const result = await getDict({ type: str });
  dictList.value = result.data || [];
};
getDictFn('XMYXJ');
// 需要用到公司列表
const orgList = ref<any>();
const getOrgList = async () => {
  const { error, data } = await getOrganazationList();
  if (!error) {
    orgList.value = data.records;
  }
};
getOrgList();
// 权限钩子函数
const { hasAuth } = useAuth();

// 编辑的数据
const editingData = ref<Api.Project.ResourceProject | null>(null);

const { tableWrapperRef, scrollConfig } = useTableScroll(1000);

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
  apiFn: getProjectList,
  apiParams: {
    current: 1,
    size: 1000,
  },
  columns: () => [
    {
      key: 'organization',
      dataIndex: 'organization',
      title: '公司名称',
      align: 'center',
      customRender: obj => {
        return obj.record?.organization?.name;
      },
    },
    {
      key: 'project_name',
      dataIndex: 'project_name',
      align: 'center',
      title: '项目名称',
    },
    {
      key: 'start_date',
      dataIndex: 'start_date',
      align: 'center',
      title: '开始/结束日期',
      customRender: obj => {
        if (obj.record?.start_date) {
          return `${dayjs(obj.record?.start_date).format('YYYY-MM-DD') || ''} ~ ${dayjs(obj.record?.end_date || '').format('YYYY-MM-DD')}`;
        }
        return '';
      },
    },
    {
      key: 'project_status',
      dataIndex: 'project_status',
      align: 'center',
      title: '项目状态',
      customRender: obj => {
        return obj.record?.status_dict.name || '未开始';
      },
    },
    {
      key: 'priority',
      dataIndex: 'priority',
      align: 'center',
      title: '项目优先级',
      customRender: obj => {
        console.log(obj);

        return obj.record?.priority_dict.name;
      },
    },
    {
      key: 'progress',
      dataIndex: 'progress',
      align: 'center',
      title: '项目进度',
      customRender: ({ text }) => <Tag>{text}</Tag>,
    },
    {
      key: 'createdAt',
      dataIndex: 'createdAt',
      title: $t(I18N_COMMON.CREATEDAT),
      align: 'center',
      width: 160,
      customRender: ({ text }) => dayjs(text).format('YYYY-MM-DD HH:mm:ss'),
    },
    {
      key: 'operate',
      title: $t(I18N_COMMON.OPERATE),
      align: 'center',
      width: 130,
      fixed: 'right',
      customRender: ({ record }) => (
        <div class="flex-center gap-8px">
          {hasAuth(MENU.EDIT) ? (
            <Button type="primary" ghost size="small" onClick={() => edit(record)}>
              {$t(I18N_COMMON.EDIT)}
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

const { drawerVisible, operateType, handleAdd, handleEdit, checkedRowKeys, onDeleted } = useTableOperate(data, getData);

/** @description: 删除菜单 */
const handleDelete = async (id: string) =>
  await delProject({ id }).then(({ error }) => {
    if (!error) {
      onDeleted();
    }
  });

/** @description: 编辑菜单 */
const edit = (record: Api.Project.ResourceProject) => {
  editingData.value = record;
  handleEdit(record.id);
};
</script>

<template>
  <PageContainer>
    <!-- 顶部搜索 -->
    <template #header>
      <HeaderSearch
        v-model:model="searchParams"
        :update-search-params="updateSearchParams"
        @reset="resetSearchParams"
        @search="getDataByPage"
      />
    </template>
    <!-- 右侧操作区 -->
    <template #extra>
      <TableHeaderOperation
        v-model:columns="columnChecks"
        :disabled-delete="checkedRowKeys.length === 0"
        :loading="loading"
        :add-btn="hasAuth(MENU.ADD)"
        @add="handleAdd"
        @refresh="getData"
      />
    </template>
    <!-- 表格 -->
    <ATable
      ref="tableWrapperRef"
      :columns="columns"
      :data-source="data"
      size="small"
      :scroll="scrollConfig"
      :loading="loading"
      row-key="id"
      :pagination="false"
      class="h-full"
    />
    <!-- 操作弹窗 -->
    <OperateModal
      v-model:visible="drawerVisible"
      :operate-type="operateType"
      :row-data="editingData"
      :dict-list="dictList"
      :org-list="orgList"
      :data-source="data"
      @submitted="getDataByPage"
    />
  </PageContainer>
</template>
