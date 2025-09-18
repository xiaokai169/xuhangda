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

defineOptions({
  name: 'HeaderSearch',
});

// 父组件传递的值
type Props = {
  updateSearchParams: (value: any) => void;
};
const props = defineProps<Props>();
const model = defineModel<Api.Purchase.ParamsPurchase>('model');

interface Emits {
  (e: 'reset'): void;
  (e: 'search'): void;
}
const projectList = ref<any>();
const getProjectListFn = async () => {
  const { error, data } = await getProjectList();
  if (!error) {
    projectList.value = data.records || [];
    console.log(projectList.value,'projectList');

  }
};
getProjectListFn();
const emit = defineEmits<Emits>();

const { formRef, validate, resetFields } = useAntdForm();


async function reset() {
  await resetFields();
  createdAt.value = undefined;
  if (model.value) {
    model.value.name = '';
    model.value.manufacturer = '';
    model.value.project_id = '';
  }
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
  <ACard :bordered="false" class="card-wrapper">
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
          <AFormItem label="项目名称" name="project_id" class="m-0">
            <DictSelect v-model:value="model.project_id" :list-data="projectList" label-str="project_name" value-str="id"/>
            <!-- <AInput v-model:value="model.projectName" placeholder="请输入" /> -->
          </AFormItem>
        </ACol>
        <ACol :span="24" :md="12" :lg="6">
          <AFormItem label="采购名称" name="title" class="m-0">
            <AInput v-model:value="model.name" placeholder="请输入" />
          </AFormItem>
        </ACol>
        <ACol :span="24" :md="12" :lg="6">
          <AFormItem label="厂家" name="manufacturer" class="m-0">
            <AInput v-model:value="model.manufacturer" placeholder="请输入" />
            <!-- <DictSelect v-model:value="model.project_id" :list-data="projectList" /> -->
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
