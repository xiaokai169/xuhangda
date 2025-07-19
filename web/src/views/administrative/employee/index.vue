<script setup lang="tsx">
import { Button, Popconfirm, Tag } from 'ant-design-vue';
import dayjs from 'dayjs';
import { eq } from 'lodash-es';
import { ref } from 'vue';

import SvgIcon from '@/components/custom/svg-icon.vue';
import { EMPLOYEE } from '@/enum/auth';
import { I18N_COMMON } from '@/enum/i18n';
import { useAuth } from '@/hooks/business/auth';
import { useTable, useTableOperate, useTableScroll } from '@/hooks/common/table';
import { $t } from '@/locales';
import { delEmployee, exportFile, getDict, getEmployeetList, getOrganazationList, importEmployee } from '@/service/api';
import { useAuthStore } from '@/store/modules/auth';
import { download } from '@/utils/index';

import HeaderSearch from './modules/header-search.vue';
import OperateModal from './modules/operate-modal.vue';

const authStore = useAuthStore();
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

// 编辑的数据
const editingData = ref<Api.Employee.ResourceEmployee | null>(null);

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
  apiFn: getEmployeetList,
  apiParams: {
    current: 1,
    size: 1000,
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
    // {
    //   key: 'project',
    //   dataIndex: 'project',
    //   align: 'center',
    //   title: '项目名称',
    //   customRender: (obj: any) => {
    //     if (obj.record && obj.record.projectToEmployee[0]) {
    //       const project: any = obj.record.projectToEmployee[0];
    //       if (project.projects) {
    //         const projects: any = project.projects;
    //         return projects.project_name;
    //       }
    //     }
    //     return '';
    //   },
    // },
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
      width: 60,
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
      key: 'idNumber',
      dataIndex: 'idNumber',
      align: 'center',
      title: '身份证号',
    },
    // {
    //   key: 'hire_date',
    //   dataIndex: 'hire_date',
    //   align: 'center',
    //   title: '入职日期',
    // },
    {
      key: 'position_code_dict',
      dataIndex: 'position_code_dict',
      align: 'center',
      title: '工种',
      customRender: obj => {
        return obj.record?.position_code_dict?.name;
      },
    },
    // {
    //   key: 'price',
    //   dataIndex: 'price',
    //   align: 'center',
    //   title: '单价（1/天）',
    // },
    {
      key: 'employee_category_dict',
      dataIndex: 'employee_category_dict',
      align: 'center',
      title: '员工类别',
      customRender: obj => {
        return obj.record?.employee_category_dict?.name;
      },
    },
    {
      key: 'employee_status_dict',
      dataIndex: 'employee_status_dict',
      align: 'center',
      title: '员工状态',
      customRender: obj => {
        return obj.record?.employee_status_dict?.name;
      },
    },
    {
      key: 'archive_number',
      dataIndex: 'archive_number',
      align: 'center',
      title: '档案编号',
    },
    {
      key: 'assessmentScore',
      dataIndex: 'assessmentScore',
      align: 'center',
      title: '考核成绩',
    },
    {
      key: 'price',
      dataIndex: 'price',
      align: 'center',
      title: '单价/日',
    },
    {
      key: 'entryDate',
      dataIndex: 'entryDate',
      align: 'center',
      title: '进场时间',
      customRender: ({ text }) => dayjs(text).format('YYYY-MM-DD'),
       sorter: (a, b) => {
      // 使用 dayjs 比较两个日期
      return dayjs(a.entryDate).unix() - dayjs(b.entryDate).unix();
    },
    },
    {
      key: 'exitDate',
      dataIndex: 'exitDate',
      align: 'center',
      title: '退厂时间',
      customRender: ({ text }) => (text ? dayjs(text).format('YYYY-MM-DD') : '-'),

    },
    // {
    //   key: 'createdAt',
    //   dataIndex: 'createdAt',
    //   title: $t(I18N_COMMON.CREATEDAT),
    //   align: 'center',
    //   width: 160,
    //   customRender: ({ text }) => dayjs(text).format('YYYY-MM-DD HH:mm:ss'),
    // },
    {
      key: 'operate',
      title: $t(I18N_COMMON.OPERATE),
      align: 'center',
      width: 130,
      fixed: 'right',
      customRender: ({ record }) => (
        <div class="flex-center gap-8px">
          {hasAuth(EMPLOYEE.EDIT) ? (
            <Button type="primary" ghost size="small" onClick={() => edit(record)}>
              {$t(I18N_COMMON.EDIT)}
            </Button>
          ) : null}
          {hasAuth(EMPLOYEE.DELETE) ? (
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
  exportFile(searchParams).then(res => {
    console.log(res);
    console.log('Data type:', res.data.constructor.name);
    download(res);
  });
};
const importFn = async (file: any) => {
  console.log('导入');
  if (!file.file) return;
  const formData = new FormData();
  formData.append('file', file.file);

  importEmployee(file.file, formData, (e: any) => {
    console.log(file.file, 'options.file');
  }).then(res => {
    const { total, successCount, failedCount }: any = res.data;
    window.$message?.warning($t(`上传${total},成功：${successCount},失败：${failedCount}`));
  });
};
/** @description: 删除菜单 */
const handleDelete = async (id: string) =>
  await delEmployee(id).then(({ error }) => {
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
        :org-list="orgList"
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
        :import-btn="hasAuth(EMPLOYEE.IMPORT)"
        :export-btn="hasAuth(EMPLOYEE.EXPORT)"
        :add-btn="hasAuth(EMPLOYEE.ADD)"
        @add="handleAdd"
        @refresh="getData"
        @export-fn="exportFn"
        @import-fn="importFn"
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
      :org-list="orgList"
      :dict-list="dictList"
      :data-source="data"
      @submitted="getDataByPage"
    />
  </PageContainer>
</template>
