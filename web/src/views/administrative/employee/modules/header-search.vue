<script setup lang="ts">
import type { RangePicker } from 'ant-design-vue';
import dayjs from 'dayjs';
import { ref } from 'vue';

import { I18N_COMMON } from '@/enum/i18n';
import { useAntdForm } from '@/hooks/common/form';
import { $t } from '@/locales';
import { getProjectList } from '@/service/api';
// 创建时间
const createdAt = ref<InstanceType<typeof RangePicker>['value']>();
// 固定字典
const listData = [
  { code: '1', name: '男' },
  { code: '2', name: '女' },
];
defineOptions({
  name: 'HeaderSearch',
});

// 父组件传递的值
type Props = {
  updateSearchParams: (value: any) => void;
  orgList: any;
};
const props = defineProps<Props>();

interface Emits {
  (e: 'reset'): void;
  (e: 'search'): void;
}
const projectList = ref<any>();
const getProjectListFn = async () => {
  const { error, data } = await getProjectList();
  if (!error) {
    projectList.value = data || [];
  }
};
getProjectListFn();
const emit = defineEmits<Emits>();

const { formRef, validate, resetFields } = useAntdForm();

const model = defineModel<Api.Employee.ParamsEmployee>('model', {
  required: true,
});

async function reset() {
  await resetFields();
  createdAt.value = undefined;
  emit('reset');
}

async function search() {
  await validate();
  if (createdAt.value?.length) {
    props.updateSearchParams({
      startTime: dayjs(createdAt.value[0]).startOf('day').valueOf(),
      endTime: dayjs(createdAt.value[1]).endOf('day').valueOf(),
    });
  } else {
    props.updateSearchParams({
      startTime: undefined,
      endTime: undefined,
    });
  }

  emit('search');
}
</script>

<template>
  <ACard :title="$t(I18N_COMMON.SEARCH)" :bordered="false" class="card-wrapper">
    <AForm
      ref="formRef"
      :model="model"
      :label-col="{
        span: 5,
        md: 7,
      }"
    >
      <ARow :gutter="[16, 16]" wrap>
        <ACol :span="24" :md="12" :lg="6">
          <AFormItem label="公司名称" name="title" class="m-0">
            <ATreeSelect
              v-model:value="model.org_id"
              show-search
              :dropdown-style="{ maxHeight: '400px', overflow: 'auto' }"
              placeholder="请选择"
              allow-clear
              tree-default-expand-all
              :tree-data="orgList || []"
              tree-node-filter-prop="name"
              :field-names="{ label: 'name', value: 'id' }"
            ></ATreeSelect>
          </AFormItem>
        </ACol>
        <!--
 <ACol :span="24" :md="12" :lg="6">
          <AFormItem label="项目名称" name="project_id" class="m-0">
            <DictSelect v-model:value="model.project_id" :list-data="projectList" />
          </AFormItem>
        </ACol> 
-->
        <ACol :span="24" :md="12" :lg="6">
          <AFormItem label="姓名" name="employee_name" class="m-0">
            <AInput v-model:value="model.name" allow-clear placeholder="请输入姓名" />
          </AFormItem>
        </ACol>
        <ACol :span="24" :md="12" :lg="6">
          <AFormItem label="单价" name="price" class="m-0">
            <AInput v-model:value="model.price" allow-clear placeholder="请输入" />
          </AFormItem>
        </ACol>
        <ACol :span="24" :md="12" :lg="6">
          <AFormItem label="性别" name="gender" class="m-0">
            <DictSelect v-model:value="model.gender" :list-data="listData" />
          </AFormItem>
        </ACol>

        <ACol :span="24" :md="12" :lg="6">
          <AFormItem label="工种" name="position_code" class="m-0">
            <DictSelect v-model:value="model.position_code" code="GZ" />
          </AFormItem>
        </ACol>
        <ACol :span="24" :md="12" :lg="6">
          <AFormItem label="员工类别" name="marital_status" class="m-0">
            <DictSelect v-model:value="model.marital_status" code="YGLB" />
          </AFormItem>
        </ACol>
        <ACol :span="24" :md="12" :lg="6">
          <AFormItem label="员工状态" name="employee_status" class="m-0">
            <DictSelect v-model:value="model.employee_status" code="YGZT" />
          </AFormItem>
        </ACol>
        <!--
 <ACol :span="24" :md="12" :lg="6">
          <AFormItem :label="$t(I18N_COMMON.CREATEDAT)" class="m-0">
            <ARangePicker v-model:value="createdAt" />
          </AFormItem>
        </ACol>
-->
        <div class="flex-1">
          <AFormItem class="m-0">
            <div class="w-full flex-y-center justify-end gap-12px">
              <AButton @click="reset">
                <template #icon>
                  <icon-ic-round-refresh class="align-sub text-icon" />
                </template>
                <span class="ml-8px">{{ $t(I18N_COMMON.RESET) }}</span>
              </AButton>
              <AButton type="primary" ghost @click="search">
                <template #icon>
                  <icon-ic-round-search class="align-sub text-icon" />
                </template>
                <span class="ml-8px">{{ $t(I18N_COMMON.SEARCH) }}</span>
              </AButton>
            </div>
          </AFormItem>
        </div>
      </ARow>
    </AForm>
  </ACard>
</template>
