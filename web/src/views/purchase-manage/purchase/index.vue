<script setup lang="tsx">
import { Button, Popconfirm } from 'ant-design-vue';
import dayjs from 'dayjs';
import { ref } from 'vue';

import { PURCHASE } from '@/enum/auth';
import { I18N_COMMON } from '@/enum/i18n';
import { useAuth } from '@/hooks/business/auth';
import { useAuthStore } from '@/store/modules/auth';
import { useTable, useTableOperate, useTableScroll } from '@/hooks/common/table';
import { $t } from '@/locales';
import { deletePurchases, getPurchases, purchaseExprot, purchaseImport, getFindAllTotal } from '@/service/api';
import { download } from '@/utils/index';

import HeaderSearch from './modules/header-search.vue';
import OperateModal from './modules/operate-modal.vue';

// 需要用到字典
const dictList = ref<any>();
// 需要用到公司列表

// 需要用到公司列表
// const projectList = ref<any>();
// const getProjectListFn = async () => {
//   const result = await getProjectList({ company_id: authStore.userInfo.orgId });
//   projectList.value = result.data?.records || [];
// };
// getProjectListFn();
// 权限钩子函数
const { hasAuth } = useAuth();
const authStore = useAuthStore();
// 编辑的数据
const editingData = ref<any>(null);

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
  apiFn: getPurchases,
  apiParams: {
    current: 1,
    size: 1000,
  },
  columns: () => [
    {
      key: 'project_name',
      dataIndex: 'project_name',
      title: '项目',
      align: 'center',
    },
    {
      key: 'name',
      dataIndex: 'name',
      title: '采购名称',
      align: 'center',
    },
    {
      key: 'quantity',
      dataIndex: 'quantity',
      align: 'center',
      title: '数量',
    },
    {
      key: 'amount',
      dataIndex: 'amount',
      align: 'center',
      title: '采购金额',
    },
    {
      key: 'manufacturer',
      dataIndex: 'manufacturer',
      align: 'center',
      title: '厂家',
    },
    {
      key: 'remarks',
      dataIndex: 'remarks',
      align: 'center',
      title: '备注',
    },
    {
      key: 'purchase_date',
      dataIndex: 'purchase_date',
      title: '采购日期',
      align: 'center',
      width: 160,
      customRender: ({ text }) => dayjs(text).format('YYYY-MM-DD'),
    },
    {
      key: 'operate',
      title: $t(I18N_COMMON.OPERATE),
      align: 'center',
      width: 130,
      fixed: 'right',
      customRender: ({ record }) => (
        <div class="flex-center gap-8px">
          {hasAuth(PURCHASE.EDIT) ? (
            <Button type="primary" ghost size="small" onClick={() => edit(record)}>
              {$t(I18N_COMMON.EDIT)}
            </Button>
          ) : null}
          {hasAuth(PURCHASE.DELETE) ? (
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
const exportFn = () => {
  purchaseExprot(searchParams).then(res => {
    download(res, '采购表');
  });
};
const countAll = ref(0)
const count = ref(0)
const getTotalFn = () => {
  getFindAllTotal(searchParams).then(res => {
    countAll.value = res.data.allCount;
    if(res.data.records.length == 0) {
      count.value = 0

    }
    res.data.records.forEach((item: any) => {
      if (item.orgId == authStore.userInfo.orgId) {
        count.value = item._sum.amount
      }
    })
    console.log(countAll.value, 'authStore.userInfo.orgId');

  })
}
getTotalFn()
const importFn = async (file: any) => {
  if (!file.file) return;
  const formData = new FormData();
  formData.append('file', file.file);

  purchaseImport(file.file, formData, (e: any) => {
    console.log(file.file, 'options.file');
  }).then(res => {
    const { total, successCount, failedCount }: any = res.data;
    window.$message?.warning($t(`上传${total},成功：${successCount},失败：${failedCount}`));
  });
};
/** @description: 删除菜单 */
const handleDelete = async (id: string) =>
  await deletePurchases(id).then(({ error }) => {
    if (!error) {
      onDeleted();
    }
  });

/** @description: 编辑菜单 */
const edit = (record: Api.Project.ResourceProject) => {
  editingData.value = record;
  handleEdit(record.id);
};
const searchFn = () => {
  getDataByPage();
  getTotalFn()
}
</script>

<template>
  <PageContainer>
    <!-- 顶部搜索 -->
    <template #header>
      <HeaderSearch v-model:model="searchParams" :update-search-params="updateSearchParams" @reset="resetSearchParams"
        @search="searchFn" />
    </template>
    <template #extra>
      <div class="flex justify-between w-full items-center ">
        <div class="flex">
          <div>
            总采购金额:
            <a-tag color="pink">{{ countAll }}元</a-tag>
          </div>
          <div>
            筛选采购金额:
            <a-tag color="pink">{{ count }}元</a-tag>
          </div>
        </div>
        <!-- <Button type="primary" ghost class="m-r-12px" @click="xlsxVisible = true">按月展示</Button> -->
        <TableHeaderOperation v-model:columns="columnChecks" :disabled-delete="checkedRowKeys.length === 0"
          :loading="loading" :import-btn="true || hasAuth(PURCHASE.IMPORT)" :export-btn="true || hasAuth(PURCHASE.EXPORT)"
          :add-btn="true || hasAuth(PURCHASE.ADD)" @add="handleAdd" @refresh="getData" @export-fn="exportFn"
          @import-fn="true || importFn" />
      </div>

    </template>
    <!-- 表格 -->
    <ATable ref="tableWrapperRef" :columns="columns" :data-source="data" size="small" :scroll="scrollConfig"
      :loading="loading" row-key="id" :pagination="false" class="h-full" />
    <!-- 操作弹窗 -->
    <OperateModal v-model:visible="drawerVisible" :operate-type="operateType" :row-data="editingData"
      :dict-list="dictList" :data-source="data" @submitted="getDataByPage" />
  </PageContainer>
</template>
<style scoped lang="scss">
:deep(.ant-card-extra) {
  width: 100%;
}
</style>
