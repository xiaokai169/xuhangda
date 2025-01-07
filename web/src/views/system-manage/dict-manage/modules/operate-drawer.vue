<script setup lang="ts">
import { computed, nextTick, reactive, ref, watch } from 'vue';

import { I18nInternalization } from '@/constants/i18n';
import { OPERATION_TYPE } from '@/enum';
import { I18N_COMMON } from '@/enum/i18n';
import { useAntdForm, useFormRules } from '@/hooks/common/form';
import { $t } from '@/locales';
import { createDict, getDictType, updateDict } from '@/service/api';

defineOptions({
  name: 'OperateDrawer',
});

// 是否请求中
const loading = ref(false);

// 父组件传递的值
type Props = {
  operateType: AntDesign.TableOperateType; // 操作类型
  rowData?: Api.SystemManage.SaveDict | null; // 编辑数据
};
const props = defineProps<Props>();

// 父组件自定义事件
interface Emits {
  (e: 'submitted'): void;
}
const emit = defineEmits<Emits>();

// 抽屉显示状态
const visible = defineModel<boolean>('visible', {
  default: false,
});
const { formRef, validate, resetFields } = useAntdForm();
const { defaultRequiredRule } = useFormRules();

// 抽屉标题
const title = computed(() => I18nInternalization(`${props.operateType}Internalization`));

const model: Api.SystemManage.SaveDict = reactive(createDefaultModel());

function createDefaultModel(): Api.SystemManage.SaveDict {
  return {
    id: '',
    name: '',
    code: '',
    type: '',
    is_enabled: '1',
    sort: '',
  };
}
function codeBlurFn(): void {
  model.code = model.code.toUpperCase();
}
// 表单校验的 key
type RuleKey = Extract<keyof Api.SystemManage.SaveDict, 'name'>;

const rules: Record<RuleKey, App.Global.FormRule> = {
  name: defaultRequiredRule,
};

// 初始化
async function handleInitModel() {
  Object.assign(model, createDefaultModel());
  // isAdd.value = props.operateType === OPERATION_TYPE.ADD;
  // console.log(isAdd.value);

  if (props.operateType === 'edit' && props.rowData) {
    await nextTick();
    Object.assign(model, props.rowData);
  }
}

// 关闭抽屉
function closeDrawer() {
  visible.value = false;
}
// 提交数据
async function handleSubmit() {
  await validate().then(async () => {
    loading.value = true;
    // 判断是否新增
    const isAdd = ref<any>(props.operateType === OPERATION_TYPE.ADD);
    // 获取参数
    const params = {
      id: model.id || undefined,
      type: model.type || '',
      name: model.name || '',
      code: model.code || '',
      sort: model.sort || '',
      is_enabled: model.is_enabled || '',
    };
    await (isAdd.value ? createDict : updateDict)(params)
      .then(({ error }) => {
        if (!error) {
          window.$message?.success($t(`common.${props.operateType}Success`));
          closeDrawer();
          emit('submitted');
        }
      })
      .finally(() => {
        loading.value = false;
      });
  });
}
class dictType {
  searchDictType: string | undefined;
  dictTypeList: any;
  list: any;
  constructor() {
    this.getApi();
  }
  async getApi() {
    const res = await getDictType();
    // eslint-disable-next-line no-multi-assign
    this.list = this.dictTypeList = res?.data?.records || [];
  }
  searchVal() {
    this.dictTypeList = this.list.filter((ele: any) => ele.name.includes(this.searchDictType));
  }
}
// eslint-disable-next-line new-cap
const dictTypeVal = reactive<any>(new dictType());

const typeChange = (value: any) => {
  model.type = value;
  model.code = `${value}_`;
};
const handleBlur = () => {
  console.log('blur');
};
const handleFocus = () => {};
const filterOption = (input: string, option: any) => {
  console.log(option);

  return option.name.includes(input);
};
watch(visible, () => {
  if (visible.value) {
    handleInitModel();
    resetFields();
  }
});
</script>

<template>
  <ADrawer v-model:open="visible" :title="title" :width="360">
    <AForm ref="formRef" layout="vertical" :model="model" :rules="rules">
      <AFormItem label="字典类型" name="type">
        <ASelect
          v-model:value="dictTypeVal.searchDictType"
          show-search
          placeholder="搜索"
          :options="dictTypeVal.dictTypeList"
          :field-names="{ label: 'name', value: 'code' }"
          :filter-option="filterOption"
          @focus="handleFocus"
          @blur="handleBlur"
          @change="typeChange"
        ></ASelect>
      </AFormItem>
      <AFormItem label="字典名称" name="name">
        <AInput v-model:value="model.name" show-count :maxlength="32" placeholder="请输入" />
      </AFormItem>
      <AFormItem label="类型编码" name="code">
        <AInput v-model:value="model.code" show-count :maxlength="500" placeholder="请输入" @blur="codeBlurFn" />
      </AFormItem>
      <AFormItem label="排序" name="sort">
        <AInput v-model:value="model.sort" show-count :maxlength="500" placeholder="请输入" />
      </AFormItem>
      <AFormItem label="状态" name="is_enabled">
        <ASwitch
          v-model:checked="model.is_enabled"
          checked-children="启用"
          un-checked-children="禁用"
          checked-value="1"
          un-checked-value="2"
        />
      </AFormItem>
    </AForm>
    <template #footer>
      <ASpace :size="16">
        <AButton @click="closeDrawer">{{ $t(I18N_COMMON.CANCEL) }}</AButton>
        <AButton type="primary" :loading="loading" @click="handleSubmit">{{ $t(I18N_COMMON.CONFIRM) }}</AButton>
      </ASpace>
    </template>
  </ADrawer>
</template>
