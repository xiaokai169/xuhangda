<script setup lang="ts">
import { reactive, watch } from 'vue';

import { I18N_COMMON } from '@/enum/i18n';
import { useAntdForm } from '@/hooks/common/form';
import { $t } from '@/locales';

defineOptions({
  name: 'HeaderSearch',
});

// 父组件传递的值
type Props = {
  updateSearchParams: (value: Api.SystemManage.ParamDict) => void;
  typeList: any;
};
const props = defineProps<Props>();

interface Emits {
  (e: 'reset'): void;
  (e: 'search'): void;
}
class DictType {
  searchDictType: any;
  dictTypeList: any;
  constructor() {
    this.setList(props.typeList);
  }
  setList(list: any) {
    this.dictTypeList = list || [];
  }
  // eslint-disable-next-line class-methods-use-this
  typeChange(value: any) {
    model.value.type = value;
  }
  // eslint-disable-next-line class-methods-use-this
  filterOption(input: string, option: any) {
    return option.name.includes(input);
  }
}
const dictType = reactive<any>(new DictType());

watch(
  () => props.typeList,
  (val: any) => {
    dictType.setList(val);
  },
);
const emit = defineEmits<Emits>();

const { formRef, validate, resetFields } = useAntdForm();

const model = defineModel<Api.SystemManage.ParamDict>('model', {
  required: true,
});

async function reset() {
  await resetFields();
  dictType.searchDictType = '';
  emit('reset');
}

async function search() {
  await validate();
  props.updateSearchParams({
    name: model.value.name,
    code: model.value.code,
    type: model.value.type,
    is_enabled: model.value.is_enabled,
  });

  emit('search');
}
function handleChange() {}
function enabledFocus() {}
</script>

<template>
  <ACard :title="$t(I18N_COMMON.SEARCH)" :bordered="false">
    <AForm
      ref="formRef"
      :model="model"
      :label-col="{
        span: 5,
        md: 7,
      }"
    >
      <ARow :gutter="[16, 16]" wrap>
        <div class="w-100% flex">
          <div class="flex-flow w-100% flex">
            <ACol :span="24" :md="12" :lg="6">
              <AFormItem label="字典名称" name="name" class="m-0">
                <AInput v-model:value="model.name" allow-clear placeholder="请输入" />
              </AFormItem>
            </ACol>
            <ACol :span="24" :md="12" :lg="6">
              <AFormItem label="字典类型" name="type" class="m-0">
                <ASelect
                  v-model:value="dictType.searchDictType"
                  show-search
                  allow-clear
                  placeholder="搜索"
                  :options="dictType.dictTypeList"
                  :field-names="{ label: 'name', value: 'code' }"
                  :filter-option="dictType.filterOption"
                  @change="dictType.typeChange"
                ></ASelect>
              </AFormItem>
            </ACol>
            <ACol :span="24" :md="12" :lg="6">
              <AFormItem label="字典编码" name="code" class="m-0">
                <AInput v-model:value="model.code" allow-clear placeholder="请输入" />
              </AFormItem>
            </ACol>
            <ACol :span="24" :md="12" :lg="6">
              <AFormItem label="状态" name="is_enabled" class="m-0">
                <ASelect
                  v-model:value="model.is_enabled"
                  allow-clear
                  placeholder="请选择"
                  @focus="enabledFocus"
                  @change="handleChange"
                >
                  <ASelectOption value="">全部</ASelectOption>
                  <ASelectOption value="1">启用</ASelectOption>
                  <ASelectOption value="2">禁用</ASelectOption>
                </ASelect>
              </AFormItem>
            </ACol>
          </div>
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
        </div>
      </ARow>
    </AForm>
  </ACard>
</template>

<style scoped></style>
