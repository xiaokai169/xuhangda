<script setup lang="ts">
import { watch } from 'fs';
import type { Dayjs } from 'dayjs';
import dayjs from 'dayjs';
import { ref } from 'vue';

// 创建时间
import { I18N_COMMON } from '@/enum/i18n';
import { useAntdForm } from '@/hooks/common/form';
import { $t } from '@/locales';
import { getProjectList } from '@/service/api';

const loadingFlag = ref(false);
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
interface Emits {
  (e: 'reset'): void;
  (e: 'search'): void;
}
const projectList = ref<any>();
const getProjectListFn = async () => {
  loadingFlag.value = true;
  const { error, data } = await getProjectList();
  loadingFlag.value = false;

  if (!error) {
    projectList.value = data.records || [];
  }
};
getProjectListFn();
const emit = defineEmits<Emits>();

const { formRef, validate, resetFields } = useAntdForm();
const mothStr = ref<Dayjs>(dayjs());
const model = defineModel<{
  name: string;
  date: Dayjs;
  org_id: string;
}>('model', {
  required: true,
});
async function reset() {
  await resetFields();
  emit('reset');
}

async function search() {
  model.value.date = dayjs(mothStr.value).format('YYYY-MM');
  await validate();
  emit('search');
}
</script>

<template>
  <ACard v-if="!loadingFlag" :title="$t(I18N_COMMON.SEARCH)" :bordered="false" class="card-wrapper">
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
            <ATreeSelect v-model:value="model.org_id" show-search
              :dropdown-style="{ maxHeight: '400px', overflow: 'auto' }" placeholder="请选择"
              tree-default-expand-all :tree-data="orgList || []" tree-node-filter-prop="name"
              :field-names="{ label: 'name', value: 'id' }"></ATreeSelect>
          </AFormItem>
        </ACol>
        <ACol :span="24" :md="12" :lg="6">
          <AFormItem label="姓名" name="name" class="m-0">
            <AInput v-model:value="model.name" allow-clear placeholder="请输入姓名" />
          </AFormItem>
        </ACol>
        <ACol :span="24" :md="12" :lg="6">
          <AFormItem label="月份" name="date" class="m-0">
            <ADatePicker v-model:value="mothStr" :allow-clear="false" picker="month" class="w-100%" @change="search" />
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
