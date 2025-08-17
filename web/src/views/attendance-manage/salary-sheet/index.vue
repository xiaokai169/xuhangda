<script setup lang="tsx">
import { Button } from 'ant-design-vue';
import dayjs from 'dayjs';
import { ref } from 'vue';

import { useTable, useTableScroll } from '@/hooks/common/table';
import { getOrganazationList, getSalaryExportFile, getSalaryList } from '@/service/api';
import { download } from '@/utils/index';
import ExportFile from './modules/ExportFile.vue'
import HeaderSearch from './modules/header-search.vue';
import { useAuthStore } from '@/store/modules/auth';
defineOptions({
  name: 'Attendance',
});
const orgList = ref<any>();
const authStore = useAuthStore();
const orgId = ref<any>(authStore.userInfo.orgId);

const getOrgList = async () => {
  const { error, data } = await getOrganazationList();
  if (!error) {
    orgList.value = data.records;
    searchParams.org_id = orgId;
    orgId.value = data.records[0]?.id;
  }
};
getOrgList();
const { tableWrapperRef, scrollConfig } = useTableScroll(1000);

const { columns, data, getDataByPage, loading, searchParams, updateSearchParams, resetSearchParams } = useTable({
  apiFn: getSalaryList,
  apiParams: {
    date: dayjs().format('YYYY-MM'),
    org_id: orgId,
  },
  columns: () => [
    {
      key: 'name',
      dataIndex: 'name',
      align: 'center',
      title: '姓名',
    },
    {
      key: 'idNumber',
      dataIndex: 'idNumber',
      align: 'center',
      title: '身份证号',
    },
    {
      key: 'phone',
      dataIndex: 'phone',
      align: 'center',
      title: '联系方式',
    },
    {
      key: 'positionName',
      dataIndex: 'positionName',
      align: 'center',
      title: '工种',
    },
    {
      key: 'entryDate',
      dataIndex: 'entryDate',
      align: 'center',
      title: '进场日期',
    },
    {
      key: 'exitDate',
      dataIndex: 'exitDate',
      align: 'center',
      title: '退厂日期',
    },
    {
      key: 'shouldPay',
      dataIndex: 'shouldPay',
      align: 'center',
      title: '应发工资',
    },
    {
      key: 'actualPay',
      dataIndex: 'actualPay',
      align: 'center',
      title: '实发工资',
    },
    {
      key: 'withhold',
      dataIndex: 'withhold',
      align: 'center',
      title: '代扣',
    },
    {
      key: 'paymentOnBehalf',
      dataIndex: 'paymentOnBehalf',
      align: 'center',
      title: '代缴',
    },
    {
      key: 'obtain',
      dataIndex: 'obtain',
      align: 'center',
      title: '借支',
    },
    {
      key: 'bank_card',
      dataIndex: 'bank_card',
      align: 'center',
      title: '银行卡号',
    },
    {
      key: 'contract_code',
      dataIndex: 'contract_code',
      align: 'center',
      title: '劳务合同编号',
    },
  ],
});
const loadingBtn = ref<any>(false);
const exportFlag = ref<any>(false);
const exportAttenFn = () => {
  exportFlag.value = true;
  // getSalaryExportFile({ date: searchParams.date }).then(res => {
  //   loadingBtn.value = false;
  //   download(res, `${dayjs().format('YYYY年MM月')}考勤记录`);
  // });
};
</script>

<template>
  <PageContainer>
    <!-- 顶部搜索 -->
    <template #header>
      <HeaderSearch
        v-model:model="searchParams"
        :update-search-params="updateSearchParams"
        :org-list="orgList"
        @reset="resetSearchParams"
        @search="getDataByPage"
      />
    </template>
    <template #extra>
      <div>
        <Button type="primary" ghost class="m-r-12px" :loading="loadingBtn" @click="exportAttenFn">导出工资表</Button>
      </div>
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
    <ExportFile v-model:visible="exportFlag" :search-params="searchParams"></ExportFile>

  </PageContainer>
</template>
