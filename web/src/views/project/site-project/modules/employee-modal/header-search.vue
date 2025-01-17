<script setup lang="ts">
import type { RangePicker } from 'ant-design-vue';
import dayjs from 'dayjs';
import { ref } from 'vue';

import { I18nEntry, I18nMenu } from '@/constants/i18n';
import { I18N_COMMON } from '@/enum/i18n';
import { useAntdForm } from '@/hooks/common/form';
import { $t } from '@/locales';

// 创建时间
const createdAt = ref<InstanceType<typeof RangePicker>['value']>();
const searchParams: any = {
  employee_name: {
    type: 'text',
    placeholder: '请输入',
    title: '姓名',
  },
  gender: {
    type: 'select',
    placeholder: '请选择',
    title: '性别',
    list: [
      { code: '1', name: '男' },
      { code: '2', name: '女' },
    ],
  },
  phone: {
    type: 'text',
    placeholder: '请输入',
    title: '手机号',
  },

  price: {
    type: 'text',
    placeholder: '请输入',
    title: '单价',
  },
  position_code: {
    type: 'select',
    placeholder: '请选择',
    title: '工种',
    code: 'GZ',
  },
  employee_category: {
    type: 'select',
    title: '员工类别',
    placeholder: '请选择',
    code: 'YGLB',
  },
};
defineOptions({
  name: 'HeaderSearch',
});

// 父组件传递的值
type Props = {
  updateSearchParams: (value: Api.Employee.ParamsEmployee) => void;
};
const props = defineProps<Props>();

interface Emits {
  (e: 'reset'): void;
  (e: 'search'): void;
}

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
        <ACol v-for="(val, key) in searchParams" :key="key" :span="24" :md="12" :lg="6">
          <AFormItem v-if="val.type == 'text'" :label="val.title" :name="key" class="m-0">
            <AInput v-model:value="model[key]" allow-clear :placeholder="val.placeholder" />
          </AFormItem>
          <AFormItem v-if="val.type == 'select'" :label="val.title" :name="key" class="m-0">
            <DictSelect v-model:value="model[key]" :code="val.code || ''" :list-data="val.list || []" />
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
