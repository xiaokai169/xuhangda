<script setup lang="ts">
import { SimpleScrollbar } from '@sa/materials';
import dayjs from 'dayjs';
import { computed, nextTick, reactive, ref, watch } from 'vue';

import { I18nMenu } from '@/constants/i18n';
import { OPERATION_TYPE } from '@/enum';
import { useAntdForm, useFormRules } from '@/hooks/common/form';
import { $t } from '@/locales';
import { createPurchases, deletePurchases, getProjectList, updatePurchases } from '@/service/api';
import { useAuthStore } from '@/store/modules/auth';

import detailKeys from './detailKeys';
defineOptions({
  name: 'OperateModal',
});

// 是否请求中
const loading = ref(false);

// 父组件传递的值
type Props = {
  operateType: AntDesign.TableOperateType; // 操作类型
  rowData?: Api.Project.ResourceProject | null; // 编辑数据
  id?: string;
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
const modalTitle = computed(() => I18nMenu(`${props.operateType}Menu`));
// const ent = authStore.userInfo.organization;
const model: any = reactive(createDefaultModel());
function createDefaultModel(): any {
  return {
    projectId: '',
    name: '',
    purchase_date: '',
    quantity: '',
    amount: '',
    manufacturer: '',
    remarks: '',
  };
}

// 表单校验的 key

const rules: Record<any, App.Global.FormRule> = {
  name: defaultRequiredRule,
  purchase_date: defaultRequiredRule,
  quantity: defaultRequiredRule,
  amount: defaultRequiredRule,
};
// 初始化
async function handleInitModel() {
  Object.assign(model, createDefaultModel());
  console.log(props.operateType);

  if (props.operateType === OPERATION_TYPE.EDIT && props.rowData) {
    Object.assign(model, {
      ...props.rowData,
      purchase_date: dayjs(props.rowData?.purchase_date),
      props: {},
    });
  }
}
// 关闭弹窗
const closeModal = () => {
  visible.value = false;
};

// 提交数据
async function handleSubmit() {
  await validate().then(async () => {
    loading.value = true;
    // 判断是否新增
    const isAdd = props.operateType === OPERATION_TYPE.ADD;
    // 获取参数
    const params = {
      ...model,
      purchase_date: dayjs(model.purchase_date).format('YYYY-MM-DD'),
    };
    await (isAdd ? createPurchases : updatePurchases)(params)
      .then(res => {
        if (res.data) {
          window.$message?.success($t(`common.${props.operateType}Success`));
          closeModal();
          emit('submitted');
        }
      })
      .finally(() => {
        loading.value = false;
      });
  });
}
// 获取项目列表
const authStore = useAuthStore();
const getProjectFn = () => {
  getProjectList({ org_id: authStore.userInfo.orgId }).then((res: any) => {
    detailKeys.projectId.dictList = res.data.records || [];
  });
};
getProjectFn();
watch(visible, () => {
  if (visible.value) {
    resetFields();
    handleInitModel();
  }
});
</script>

<template>
  <AModal
    v-model:open="visible"
    wrap-class-name="custom-modal-wrap"
    :title="modalTitle"
    width="80%"
    :confirm-loading="loading"
    @cancel="closeModal"
    @ok="handleSubmit"
  >
    <SimpleScrollbar class="sroll-wrapper">
      <AForm ref="formRef" :model="model" :rules="rules" positono="left" label-wrap class="pr-20px">
        <ARow>
          <ACol v-for="(val, key) in detailKeys" :key="key" :lg="val.lg || 12" :xs="val.xs || 24">
            <AFormItem v-if="val.type == 'select'" :label="val.title" :name="key">
              <DictSelect
                v-model:value="model[key]"
                :value-str="val.code || ''"
                label-str="project_name"
                :list-data="val.dictList || []"
              />
            </AFormItem>
            <AFormItem v-if="val.type == 'date'" :label="val.title" :name="key">
              <ADatePicker v-model:value="model[key]" class="w-100%" />
            </AFormItem>
            <AFormItem v-if="val.type == 'text'" :label="val.title" :name="key">
              <AInput v-model:value="model[key]" placeholder="请输入" :disabled="val.disabled" />
            </AFormItem>
            <AFormItem v-if="val.type == 'number'" :label="val.title" :name="key">
              <AInputNumber id="inputNumber" v-model:value="model[key]" :min="val.min||0" :max="val.max||100000000000" placeholder="请输入" :step="val.step||1"  class="w-100%"/>
            </AFormItem>
            <AFormItem v-if="val.type == 'textarea'" :label="val.title" :name="key">
              <ATextarea
                v-model:value="model[key]"
                placeholder="请输入"
                :auto-size="{ minRows: val.minRows || 2, maxRows: val.minRows || 5 }"
              />
            </AFormItem>
            <!-- <AFormItem v-if="val.type == 'number'" :label="val.title" :name="key">
              <AInput v-model:value="model[key]" placeholder="请输入" />
            </AFormItem> -->
          </ACol>
        </ARow>
      </AForm>
    </SimpleScrollbar>
  </AModal>
</template>

<style scoped>
:deep(.ant-form-item-label) {
  padding-left: 12px;
  width: 140px;
}

.sroll-wrapper {
  height: calc(30vh);
}
</style>
