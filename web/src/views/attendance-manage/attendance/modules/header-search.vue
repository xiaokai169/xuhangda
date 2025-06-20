<script setup lang="ts">
import type { Dayjs } from 'dayjs';
import dayjs from 'dayjs';
import { computed, ref } from 'vue';

// 创建时间
import { I18N_COMMON } from '@/enum/i18n';
import { useAntdForm } from '@/hooks/common/form';
import { $t } from '@/locales';
import { getProjectList } from '@/service/api';

const signInDate = ref<Dayjs>(dayjs());
const loadingFlag = ref(false);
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
  id?: string;
  dateStr?: string;
  status?: string;
};
const props = defineProps<Props>();
const { id: project_id, dateStr, status } = props;

interface Emits {
  (e: 'reset'): void;
  (e: 'search'): void;
}
const projectList = ref<any>();
const getProjectListFn = async () => {
  loadingFlag.value = true;
  const { error, data } = await getProjectList();
  model.value.project_id = project_id;
  loadingFlag.value = false;

  signInDate.value = dayjs(dateStr);

  if (!error) {
    projectList.value = data.records || [];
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
  emit('reset');
}

const signStatus = ref<any>(status)
async function search() {
  model.value.status = signStatus.value
  model.value.signInDate = dayjs(signInDate.value).format('YYYY-MM-DD');
  await validate();
  emit('search');
}

</script>

<template>
  <ACard v-if="!loadingFlag" :title="$t(I18N_COMMON.SEARCH)" :bordered="false" class="card-wrapper">
    <AForm ref="formRef" :model="model" :label-col="{
      span: 5,
      md: 7,
    }">
      <ARow :gutter="[16, 16]" wrap>
        <ACol :span="24" :md="12" :lg="6">
          <AFormItem label="公司名称" name="title" class="m-0">
            <ATreeSelect v-model:value="model.org_id" show-search
              :dropdown-style="{ maxHeight: '400px', overflow: 'auto' }" placeholder="请选择" allow-clear
              tree-default-expand-all :tree-data="orgList || []" tree-node-filter-prop="name"
              :field-names="{ label: 'name', value: 'id' }"></ATreeSelect>
          </AFormItem>
        </ACol>
        <ACol :span="24" :md="12" :lg="6">
          <AFormItem label="项目名称" name="project_id" class="m-0">
            <DictSelect v-model:value="model.project_id" :list-data="projectList" label-str="project_name"
              value-str="id" />
          </AFormItem>
        </ACol>
        <ACol :span="24" :md="12" :lg="6">
          <AFormItem label="姓名" name="name" class="m-0">
            <AInput v-model:value="model.name" allow-clear placeholder="请输入姓名" />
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
          <AFormItem label="签到日期" class="m-0">
            <ADatePicker v-model:value="signInDate" :allow-clear="false" class="w-100%" @change="search" />
          </AFormItem>
        </ACol>
        <ACol :span="24" :md="12" :lg="6">
          <AFormItem label="签到状态" name="status" class="m-0">
            <DictSelect v-model:value="signStatus" code="QD" />
          </AFormItem>
        </ACol>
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
