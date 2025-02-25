<script setup lang="tsx">
import { Button, Input, Modal, Radio, Tag } from 'ant-design-vue';
import { Group } from 'ant-design-vue/es/radio';
import dayjs from 'dayjs';
import { eq } from 'lodash-es';
import { ref } from 'vue';

import SvgIcon from '@/components/custom/svg-icon.vue';
import { MENU } from '@/enum/auth';
import { I18N_COMMON } from '@/enum/i18n';
import { useAuth } from '@/hooks/business/auth';
import { useTable, useTableOperate, useTableScroll } from '@/hooks/common/table';
import { $t } from '@/locales';
import { createAttendance, getDict, getEmployeetList, getOrganazationList } from '@/service/api';

import HeaderSearch from './modules/header-search.vue';
import OperateModal from './modules/operate-modal.vue';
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
});
const { id: project_id, dateStr } = props;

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
const getOrgList = async () => {
  const { error, data } = await getOrganazationList();
  if (!error) {
    orgList.value = data.records;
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
    console.log(selected, selectedRows, changeRows);
  },
});
const showBtn = () => {
  return !searchParams.signInDate || searchParams.signInDate === dayjs().format('YYYY-MM-DD');
};
const { tableWrapperRef, scrollConfig } = useTableScroll(1000);

const { columns, data, getData, getDataByPage, loading, searchParams, updateSearchParams, resetSearchParams } =
  useTable({
    apiFn: getEmployeetList,
    apiParams: {
      current: 1,
      size: 1000,
      project_id: (project_id as string) || undefined,
      signInDate: (dateStr as string) || undefined,
    },
    columns: () => [
      {
        key: 'org',
        dataIndex: 'org',
        title: '公司名称',
        align: 'center',
        customRender: obj => {
          return obj.record?.org?.name;
          // return '';
        },
      },
      {
        key: 'project',
        dataIndex: 'project',
        align: 'center',
        title: '项目名称',
        customRender: (obj: any) => {
          if (obj.record && obj.record.projectToEmployee[0]) {
            const project: any = obj.record.projectToEmployee[0];
            if (project.projects) {
              const projects: any = project.projects;
              return projects.project_name;
            }
          }
          return '';
        },
      },
      {
        key: 'employee_name',
        dataIndex: 'employee_name',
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

      {
        key: 'position_code_dict',
        dataIndex: 'position_code_dict',
        align: 'center',
        title: '工种',
        customRender: obj => {
          return obj.record?.position_code_dict?.name;
        },
      },
      {
        key: 'attendance',
        dataIndex: 'attendance',
        align: 'center',
        title: '签到状态',
        customRender: obj => {
          if (obj.record.attendance?.length) {
            const signStatus = obj.record.attendance[0].signStatus;
            if (signStatus === '1') {
              return (
                <Tag bordered={false} color="processing">
                  已签到
                </Tag>
              );
            }
            if (signStatus === '2') {
              return (
                <Tag bordered={false} color="orange">
                  请假中
                </Tag>
              );
            }
            if (signStatus === '3') {
              return (
                <Tag bordered={false} color="red">
                  旷工！
                </Tag>
              );
            }
            return <Tag bordered={false}>未签到</Tag>;
          }
          return (
            <Tag bordered={false} color="magenta">
              未记录
            </Tag>
          );
        },
      },
      {
        key: 'operate',
        title: $t(I18N_COMMON.OPERATE),
        align: 'center',
        width: 300,
        fixed: 'right',
        customRender: ({ record }) => (
          <div class="flex-center gap-8px">
            {hasAuth(MENU.EDIT) ? (
              <Button type="primary" ghost size="small" loading={loading.value} onClick={() => showDeatail(record)}>
                详情
              </Button>
            ) : null}
            {hasAuth(MENU.EDIT) && showBtn() ? (
              <Button
                type="primary"
                ghost
                size="small"
                loading={loading.value}
                onClick={() => signClick([record], '1')}
              >
                签到
              </Button>
            ) : null}
            {hasAuth(MENU.EDIT) && showBtn() ? (
              <Button type="primary" ghost size="small" loading={loading.value} onClick={() => jiabanClickFn(record)}>
                加班
              </Button>
            ) : null}
            {hasAuth(MENU.EDIT) && showBtn() ? (
              <Button
                type="primary"
                ghost
                size="small"
                loading={loading.value}
                onClick={() => signClick([record], '2')}
              >
                请假
              </Button>
            ) : null}
            {hasAuth(MENU.EDIT) && showBtn() ? (
              <Button
                type="primary"
                ghost
                size="small"
                loading={loading.value}
                onClick={() => signClick([record], '3')}
              >
                旷工
              </Button>
            ) : null}
            {hasAuth(MENU.EDIT) && !showBtn() ? (
              <Button
                type="primary"
                ghost
                size="small"
                loading={loading.value}
                onClick={() => signClick([record], '5')}
              >
                补签
              </Button>
            ) : null}
          </div>
        ),
      },
    ],
  });
const { drawerVisible, operateType } = useTableOperate(data, getData);
const jiabanClickFn = (item: any) => {
  Modal.confirm({
    title: '请输入加班时长',
    content: <a-input v-model:value={item.overtime_hours} min="0" max="10" type="number" placeholder="请输入" />,
    onOk: () => {
      return new Promise((resolve: any, reject: any) => {
        // 检查条件是否符合
        if (item.overtime_hours) {
          item.overtime_hours = Number(item.overtime_hours);
          // 条件满足，执行操作并关闭对话框
          resolve();
          signClick([item], '4');
        } else {
          window.$message?.warning('加班时长不能为空');
          // 条件不满足，显示错误并保持对话框打开
          // message.error('不符合条件，无法执行操作！');
          // eslint-disable-next-line prefer-promise-reject-errors
          reject();
        }
      });
    },
  });
};
const signClick = (lists: any, signStatus: string, date?: string | undefined) => {
  loading.value = true;
  const arr: any = lists.map((item: any) => {
    return {
      employee_id: item.id,
      signStatus: signStatus === '4' ? '1' : signStatus,
      org_id: item.org.id,
      project_id: item.projectToEmployee[0].project_id,
      overtime_hours: signStatus === '4' ? item.overtime_hours : 0,
      signInDate: date,
    };
  });
  createAttendance(arr)
    .then(res => {
      if (!res.error) {
        window.$message?.success($t(`${dictObj[signStatus].text}`));
        getDataByPage();
      }
    })
    .finally(() => {
      loading.value = false;
    });
};
const remark = ref<string>('');
const signStatus = ref<string>('1');
const signClickAll = (flag: any) => {
  if (!employeesList.length) {
    window.$message?.warning('请先勾选需要操作的人员');
    return true;
  }
  if (flag === '4') {
    Modal.confirm({
      title: '备注',
      content: (
        <div>
          <Input class="m-b-12px" v-model:value={remark.value} placeholder="请输入" />
          <Input
            class="m-b-12px"
            v-model:value={remark.value}
            placeholder="请输入加班时长"
            v-if={signStatus.value === '4'}
          />
          <Group v-model:value={signStatus.value}>
            <Radio value="1">签到</Radio>
            <Radio value="2">请假</Radio>
            <Radio value="3">旷工</Radio>
            <Radio value="4">加班</Radio>
          </Group>
          {signStatus.value}
        </div>
      ),
      okText: '确认',
      cancelText: '取消',
      onOk: () => {
        signClick(employeesList, signStatus.value, searchParams.signInDate);
      },
    });
    return false;
  }
  signClick(employeesList, flag);
  return '';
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
      <HeaderSearch
        :id="project_id"
        v-model:model="searchParams"
        :org-list="orgList"
        :date-str="dateStr"
        :update-search-params="updateSearchParams"
        @reset="resetSearchParams"
        @search="getDataByPage"
      />
    </template>
    <!-- 右侧操作区 -->
    <template #extra>
      <div v-if="showBtn()">
        <Button type="primary" ghost @click="signClickAll('1')">一键签到</Button>
        <Button type="primary" ghost class="m-l-12px m-r-12px" @click="signClickAll('2')">一键早退</Button>
        <Button type="primary" ghost @click="signClickAll('3')">一键旷工</Button>
      </div>
      <Button v-if="!showBtn()" type="primary" ghost @click="signClickAll('4')">一键补签</Button>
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
      :row-selection="rowSelection"
      class="h-full"
    />
    <!-- 操作弹窗 -->
    <OperateModal
      v-model:visible="drawerVisible"
      :operate-type="operateType"
      :row-data="editingData"
      :org-list="orgList"
      :dict-list="dictList"
      :data-source="data"
      :price="price"
      @submitted="getDataByPage"
    />
  </PageContainer>
</template>
