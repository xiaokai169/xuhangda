<script setup lang="tsx">
import { Button, Tag } from 'ant-design-vue';
import dayjs from 'dayjs';
import { eq } from 'lodash-es';
import { ref } from 'vue';

import SvgIcon from '@/components/custom/svg-icon.vue';
import { ATTENDANCE } from '@/enum/auth';
import { I18N_COMMON } from '@/enum/i18n';
import { useAuth } from '@/hooks/business/auth';
import { useTable, useTableOperate, useTableScroll } from '@/hooks/common/table';
import { $t } from '@/locales';
import { getAttendancetList, getDict, getOrganazationList } from '@/service/api';

import DetailModal from './modules/detail-modal.vue';
import ExportFile from './modules/ExportFile.vue'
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
    apiFn: getAttendancetList,
    apiParams: {
      current: 1,
      size: 1000,
      status: props.status,
      org_id:orgId.value,
      project_id: project_id || '',
      signInDate: (dateStr as string) || new Date(),
    },
    columns: () => [
      {
        key: 'name',
        dataIndex: 'name',
        align: 'center',
        title: '姓名',
      },
      {
        key: 'gender',
        dataIndex: 'gender',
        align: 'center',
        title: '性别',
        customRender: ({ text }) => (

          <Tag bordered={false} color={eq(text, '1') ? 'processing' : 'magenta'}>
            <SvgIcon icon={eq(text, '1') ? 'ri:men-line' : 'ri:women-line'} class="inline-block text-lg" />
          </Tag>
        ),
      },
      {
        key: 'phone',
        dataIndex: 'phone',
        align: 'center',
        title: '联系方式',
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
        key: 'signStatus',
        dataIndex: 'signStatus',
        align: 'center',
        title: '签到状态',
        customRender: obj => {
          const signStatus = obj.record.signStatus;
          if (signStatus === '99') {
            return <Tag bordered={false}>未签到</Tag>;
          }
          if (signStatus === '1') {
            return (
              <Tag bordered={false} color="processing">
                签到
              </Tag>
            );
          }
          if (signStatus === '2') {
            return (
              <Tag bordered={false} color="orange">
                补签
              </Tag>
            );
          }
          if (signStatus === '3') {
            return (
              <Tag bordered={false} color="red">
                加班
              </Tag>
            );
          }
          if (signStatus === '4') {
            return (
              <Tag bordered={false} color="red">
                请假
              </Tag>
            );
          }
          if (signStatus === '5') {
            return (
              <Tag bordered={false} color="red">
                旷工
              </Tag>
            );
          }
          if (signStatus === '6') {
            return (
              <Tag bordered={false} color="red">
                缺卡
              </Tag>
            );
          }
          return <Tag bordered={false}>未签到</Tag>;
        },
      },
      {
        key: 'attendance_date',
        dataIndex: 'attendance_date',
        align: 'center',
        title: '签到日期',
        customRender: ({ text }) => dayjs(text).format('YYYY-MM-DD'),
      },
      {
        key: 'operate',
        title: $t(I18N_COMMON.OPERATE),
        align: 'center',
        width: 300,
        fixed: 'right',
        customRender: ({ record }) => (
          <div class="flex-center gap-8px">
            {hasAuth(ATTENDANCE.DETAIL,record.org_id) ? (
              <Button type="primary" ghost size="small" loading={loading.value} onClick={() => showDeatail(record)}>
                详情
              </Button>
            ) : null}
            {hasAuth(ATTENDANCE.QD,record.org_id) && showBtn() ? (
              <Button type="primary" ghost size="small" loading={loading.value} onClick={() => operationFn(record)}>
                签到
              </Button>
            ) : null}
          </div>
        ),
      },
    ],
  });
const { drawerVisible, operateType } = useTableOperate(data, getData);
const detailFlag = ref<boolean | undefined>(false);
const exportFlag = ref<boolean | undefined>(false);
const selectList = ref<any>([]);
const operationFn = (item: any) => {
  detailFlag.value = true;
  selectList.value = [item];
};
// const signClick = (lists: any, signStatus: string, date?: string | undefined) => {
//   loading.value = true;
//   const arr: any = lists.map((item: any) => {
//     return {
//       employee_id: item.id,
//       signStatus: signStatus === '4' ? '1' : signStatus,
//       org_id: item.org.id,
//       project_id: item.projectToEmployee[0].project_id,
//       overtime_hours: signStatus === '4' ? item.overtime_hours : 0,
//       signInDate: date,
//     };
//   });
//   createAttendance(arr)
//     .then(res => {
//       if (!res.error) {
//         window.$message?.success($t(`${dictObj[signStatus].text}`));
//         getDataByPage();
//       }
//     })
//     .finally(() => {
//       loading.value = false;
//     });
// };
const signClickAll = () => {
  if (!employeesList.length) {
    window.$message?.warning('请先勾选需要操作的人员');
    return true;
  }
  selectList.value = employeesList;
  detailFlag.value = true;
};
const exportAttenFn = () => {
  exportFlag.value = true;
  // ExportAttendanceRecordsMonth({ dateStr: dayjs(searchParams.signInDate).format('YYYY-MM-DD') }).then(res => {
  //   download(res, `${dayjs(searchParams.signInDate).format('YYYY年MM月')}考勤记录`);
  // });
};
const editingData = ref();
const price = ref<any>();
const showDeatail = (item: any) => {
  editingData.value = item;
  drawerVisible.value = true;
  price.value = item.price;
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
        <Button type="primary" ghost class="m-r-12px" @click="exportAttenFn" >考勤预览</Button>
        <Button type="primary" ghost class="m-r-12px" @click="signClickAll">批量签到</Button>
        <!-- <Button type="primary" ghost class="m-r-12px" @click="xlsxVisible = true">按月展示</Button> -->
      </div>
    </template>
    <!-- 表格 -->
    <ATable ref="tableWrapperRef" :columns="columns" :data-source="data" size="small" :scroll="scrollConfig"
      :loading="loading" row-key="id" :pagination="false" :row-selection="rowSelection" class="h-full" />
    <!-- <XlsxModal v-model:visible="xlsxVisible" :search-params="searchParams" /> -->
    <!-- 操作弹窗 -->
    <OperateModal v-model:visible="drawerVisible" :operate-type="operateType" :row-data="editingData"
      :org-list="orgList" :dict-list="dictList" :data-source="data" :price="price" @submitted="getDataByPage" />
    <!-- 操作弹窗 -->
    <DetailModal v-model:visible="detailFlag" :row-data="selectList" :date="searchParams.signInDate"
      @submitted="getDataByPage" />
    <ExportFile v-model:visible="exportFlag" :search-params="searchParams"></ExportFile>
  </PageContainer>
</template>
