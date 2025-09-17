<script setup lang="tsx">
import { Button, Tag } from 'ant-design-vue';
import dayjs from 'dayjs';
import { ref } from 'vue';

import { ATTENDANCE } from '@/enum/auth';
import { I18N_COMMON } from '@/enum/i18n';
import { useAuth } from '@/hooks/business/auth';
import { useTable, useTableOperate, useTableScroll } from '@/hooks/common/table';
import { $t } from '@/locales';
import { getAdvancesList, getDict, getOrganazationList } from '@/service/api';

import AddAdvances from './modules/addAdvances.vue'
import EeditAdvances from './modules/editAdvances.vue'
import HeaderSearch from './modules/header-search.vue';
import OperateModal from './modules/operate-modal.vue';
import { useAuthStore } from '@/store/modules/auth';
defineOptions({
  name: 'Attendance',
});
// 获取路由参数
const props = defineProps({
  id: {
    type: String,
    required: false,
    default: undefined,
  },
  dateStr: {
    type: String,
    required: false,
    default: undefined,
  },
  status: {
    type: String,
    required: false,
    default: undefined,
  },
  project_id: {
    type: String,
    required: false,
    default: undefined,
  },
});
const StatusObj: { [key: string]: { name: string, color: string } } = {
  PENDING: { name: '待还款', color: 'orange' },
  COMPLETED: { name: '已还款', color: 'green' },
  PARTIAL: { name: '部分还款', color: 'blue' },
  OVERDUE: { name: '逾期', color: 'red' },
}
const { id: project_id, dateStr, status } = props;

const dictObj: any = {
  '1': {
    text: '签到成功',
  },
  '2': {
    text: '请求成功',
  },
  '3': {
    text: '请求成功',
  },
};
// 需要用到字典
const dictList = ref<any>();
const getDictFn = async (str: string) => {
  const result = await getDict({ type: str });
  dictList.value = result.data || [];
};
getDictFn('XMYXJ');
// 需要用到公司列表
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
// 需要用到公司列表
// const projectList = ref<any>();
// const getProjectListFn = async () => {
//   const result = await getProjectList({ company_id: authStore.userInfo.orgId });
//   projectList.value = result.data?.records || [];
// };
// getProjectListFn();
// 权限钩子函数
const { hasAuth } = useAuth();
let employeesList: any = [];
const rowSelection = ref({
  checkStrictly: false,
  onChange: (selectedRowKeys: (string | number)[], selectedRows: Api.Employee.ResourceEmployee[]) => {
    employeesList = selectedRows;
  },
  onSelect: (
    record: Api.Employee.ResourceEmployee,
    selected: boolean,
    selectedRows: Api.Employee.ResourceEmployee[],
  ) => {
    console.log(record, selected, selectedRows);
  },
  onSelectAll: (
    selected: boolean,
    selectedRows: Api.Employee.ResourceEmployee[],
    changeRows: Api.Employee.ResourceEmployee[],
  ) => {
    // console.log(selected, selectedRows, changeRows);
  },
});
const showBtn = () => {
  if (!searchParams.signInDate) {
    return true;
  }
  const today = dayjs(); // 当前时间
  const isBeforeToday = dayjs(searchParams.signInDate).isBefore(today); // 直接比较
  //打印结果
  console.log(isBeforeToday); // true
  return isBeforeToday || searchParams.signInDate === dayjs().format('YYYY-MM-DD');
};
const { tableWrapperRef, scrollConfig } = useTableScroll(1000);
const { columns, data, getData, getDataByPage, loading, searchParams, updateSearchParams, resetSearchParams } =
  useTable({
    apiFn: getAdvancesList,
    apiParams: {
      current: 1,
      size: 1000,
      status: props.status,
      org_id: orgId.value,
      project_id: project_id || '',
      signInDate: (dateStr as string) || new Date(),
    },
    columns: () => [
      {
        key: 'employeeName',
        dataIndex: 'employeeName',
        align: 'center',
        title: '借款人',
      },
      {
        key: 'amount',
        dataIndex: 'amount',
        align: 'center',
        title: '借支金额',
      },
      {
        key: 'repaidAmount',
        dataIndex: 'repaidAmount',
        align: 'center',
        title: '已还金额',
      },
      {
        key: 'employeePhone',
        dataIndex: 'employeePhone',
        align: 'center',
        title: '联系方式',
      },
      {
        key: 'purpose',
        dataIndex: 'purpose',
        align: 'center',
        title: '借款用途',
      },
      {
        key: 'status',
        dataIndex: 'status',
        align: 'center',
        title: '状态',
        customRender: ({ text }) => {
          return (<Tag color={StatusObj[text].color}>{StatusObj[text].name}</Tag>)
        }
      },

      // {
      //   key: 'position_code_dict',
      //   dataIndex: 'position_code_dict',
      //   align: 'center',
      //   title: '工种',
      //   customRender: obj => {
      //     return obj.record?.position_code_dict?.name;
      //   },
      // },
      {
        key: 'operate',
        title: $t(I18N_COMMON.OPERATE),
        align: 'center',
        width: 300,
        fixed: 'right',
        customRender: ({ record }) => (
          <div class="flex-center gap-8px">
            {hasAuth(ATTENDANCE.DETAIL, record.orgId) ? (
              <Button type="primary" ghost size="small" loading={loading.value} onClick={() => showDeatail(record, record.status === 'COMPLETED' ? 'detail' : 'edit')}>
                { record.status === 'COMPLETED' ? '详情' : '还款' }
              </Button>
            ) : null}

          </div>
        ),
      },
    ],
  });
const { drawerVisible, operateType } = useTableOperate(data, getData);
const addFlag = ref<boolean>(false);
const editFlag = ref<boolean>(false);

const addFn = () => {
  addFlag.value = true;
  // ExportAttendanceRecordsMonth({ dateStr: dayjs(searchParams.signInDate).format('YYYY-MM-DD') }).then(res => {
  //   download(res, `${dayjs(searchParams.signInDate).format('YYYY年MM月')}考勤记录`);
  // });
};
const editingData = ref();
const price = ref<any>();
const advancesDetail = ref<any>();
const showDeatail = (item: any, type?: string) => {
  editFlag.value = true;
  price.value = item.price;
  advancesDetail.value = item;
  operateType.value = type ? type : 'edit';
};
</script>

<template>
  <PageContainer>
    <!-- 顶部搜索 -->
    <template #header>
      <HeaderSearch :id="project_id" v-model:model="searchParams" :org-list="orgList" :date-str="dateStr"
        :status="status" :update-search-params="updateSearchParams" @reset="resetSearchParams"
        @search="getDataByPage" />
    </template>
    <!-- 右侧操作区 -->
    <template #extra>
      <div v-if="showBtn()">
        <Button type="primary" ghost class="m-r-12px" @click="addFn">添加</Button>
      </div>
    </template>
    <!-- 表格 :row-selection="rowSelection" -->
    <ATable ref="tableWrapperRef" :columns="columns" :data-source="data" size="small" :scroll="scrollConfig"
      :loading="loading" row-key="id" :pagination="false" class="h-full" />
    <!-- <XlsxModal v-model:visible="xlsxVisible" :search-params="searchParams" /> -->
    <!-- 操作弹窗 -->
    <OperateModal v-model:visible="drawerVisible" :operate-type="operateType" :row-data="editingData"
      :org-list="orgList" :dict-list="dictList" :data-source="data" :price="price" @submitted="getDataByPage" />
    <!-- 操作弹窗 -->
    <AddAdvances v-model:visible="addFlag" :search-params="advancesDetail" :operateType="operateType"
      @submitted="getDataByPage"></AddAdvances>
    <EeditAdvances v-model:visible="editFlag" :search-params="advancesDetail" :operateType="operateType"
      @submitted="getDataByPage"></EeditAdvances>
  </PageContainer>
</template>
