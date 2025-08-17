<script lang="tsx" setup>
import { useVModel } from '@vueuse/core';
import { Tag } from 'ant-design-vue';
import { eq } from 'lodash-es';
import { ref, watch } from 'vue';

import SvgIcon from '@/components/custom/svg-icon.vue';
import { useTable, useTableOperate, useTableScroll } from '@/hooks/common/table';
import { getEmployeetList } from '@/service/api';

import HeaderSearch from './header-search.vue';
// emit
const emit = defineEmits(['update:value', 'submitted']);
// props
const props = defineProps({
  value: {
    type: Boolean,
  },
  project_id: {
    type: String,
  },
});
// 定义v-model
const employeeVisible = useVModel(props, 'value', emit);
// const { tableWrapperRef, scrollConfig } = useTableScroll(1000);
const scrollConfig = {
  x: 1000,
  y: 400,
};
const { columns, data, getDataByPage, loading, searchParams, updateSearchParams, resetSearchParams } = useTable({
  apiFn: getEmployeetList,
  apiParams: {
    current: 1,
    size: 5000,
    employee_status: 'YGZT_001',
    project_id: props.project_id || undefined,
  },
  columns: () => [
    {
      key: 'name',
      dataIndex: 'name',
      title: '姓名',
      align: 'center',
    },
    {
      key: 'gender',
      dataIndex: 'gender',
      title: '性别',
      align: 'center',
      customRender: ({ text }) => (
        <Tag bordered={false} color={eq(text, '1') ? 'processing' : 'magenta'}>
          <SvgIcon icon={eq(text, '1') ? 'ri:men-line' : 'ri:women-line'} class="inline-block text-lg" />
        </Tag>
      ),
    },
    {
      key: 'phone',
      dataIndex: 'phone',
      title: '手机号',
      align: 'center',
    },
    {
      key: 'price',
      dataIndex: 'price',
      title: '单价',
      align: 'center',
    },
    {
      key: 'position_code_dict',
      dataIndex: 'position_code_dict',
      title: '工种',
      align: 'center',
      customRender: obj => {
        return obj.record?.position_code_dict?.name;
      },
    },
    {
      key: 'employee_category_dict',
      dataIndex: 'employee_category_dict',
      title: '人员类别',
      align: 'center',
      customRender: obj => {
        return obj.record?.employee_category_dict?.name;
      },
    },
  ],
});
let employees: any = [];
const rowSelection = ref({
  checkStrictly: false,
  onChange: (selectedRowKeys: (string | number)[], selectedRows: Api.Employee.ResourceEmployee[]) => {
    employees = selectedRows;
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
const closeModal = () => {
  employeeVisible.value = false;
};
const handleSubmit = () => {
  if (employees) {
    emit('submitted', employees);
  }
  closeModal();
};
watch('props.value', () => {
  resetSearchParams();
});
</script>

<template>
  <AModal
    v-model:open="employeeVisible"
    wrap-class-name="custom-modal-wrap"
    title="选择施工人员"
    width="80%"
    :confirm-loading="loading"
    @cancel="closeModal"
    @ok="handleSubmit"
  >
    <HeaderSearch
      v-model:model="searchParams"
      :update-search-params="updateSearchParams"
      @reset="resetSearchParams"
      @search="getDataByPage"
    />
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
      :row-selection="rowSelection"
    />
  </AModal>
</template>

<style lang="scss" scoped>
.editable-cell {
  position: relative;

  .editable-cell-input-wrapper,
  .editable-cell-text-wrapper {
    padding-right: 24px;
  }

  .editable-cell-text-wrapper {
    padding: 5px 24px 5px 5px;
  }

  .editable-cell-icon,
  .editable-cell-icon-check {
    position: absolute;
    right: 0;
    width: 20px;
    cursor: pointer;
  }

  .editable-cell-icon {
    margin-top: 4px;
    display: none;
  }

  .editable-cell-icon-check {
    line-height: 28px;
  }

  .editable-cell-icon:hover,
  .editable-cell-icon-check:hover {
    color: #108ee9;
  }

  .editable-add-btn {
    margin-bottom: 8px;
  }
}

.editable-cell:hover .editable-cell-icon {
  display: inline-block;
}
</style>
