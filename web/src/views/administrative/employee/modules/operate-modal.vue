<script setup lang="ts">
import { SimpleScrollbar } from '@sa/materials';
import type { RangePicker } from 'ant-design-vue';
import type { Dayjs } from 'dayjs';
import dayjs from 'dayjs';
import { computed, nextTick, reactive, ref, watch } from 'vue';

// import UploadFile from '@/components/uploadFile/index.vue';
import { I18nMenu } from '@/constants/i18n';
import { OPERATION_TYPE } from '@/enum';
import { useAntdForm, useFormRules } from '@/hooks/common/form';
import { $t } from '@/locales';
import { createEmployee, getEmployeeDetail, updateEmployee } from '@/service/api';

import detailKeys from './detailKeys';
defineOptions({
  name: 'OperateModal',
});

const start_date = ref<Dayjs>();
// 是否请求中
const loading = ref(false);

// 父组件传递的值
type Props = {
  operateType: AntDesign.TableOperateType; // 操作类型
  rowData?: Api.Project.ResourceProject | null; // 编辑数据
  orgList: any;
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
function createDefaultModel(): Api.Employee.CreateEmployee {
  return {
    name: '',
    gender: '',
    age: '',
    idNumber: '',
    org_id: '',
    address: '',
    phone: '',
    price: null,
    archive_number: '',
    assessmentScore: null,
    position_code: '',
    employee_status: 'YGZT_001',
    employee_category: 'YGLB_001',
    entryDate: '',
    exitDate: '',
    remarks: '',
  };
}

// 表单校验的 key

const rules: Record<any, App.Global.FormRule> = {
  name: defaultRequiredRule,
  gender: defaultRequiredRule,
  age: defaultRequiredRule,
  idNumber: defaultRequiredRule,
  org_id: defaultRequiredRule,
  address: defaultRequiredRule,
  phone: defaultRequiredRule,
  archive_number: defaultRequiredRule,
  position_code: defaultRequiredRule,
  employee_status: defaultRequiredRule,
  employee_category: defaultRequiredRule,
};
// 初始化
async function handleInitModel() {
  Object.assign(model, createDefaultModel());

  if (props.operateType === OPERATION_TYPE.EDIT && props.rowData) {
    const { error, data } = await getEmployeeDetail(props.rowData.id);
    if (!error) {
      Object.assign(model, {
        ...data,
        props: {},
      });
      model.entryDate = model.entryDate ? dayjs(model.entryDate) : null;
      model.exitDate = model.exitDate ? dayjs(model.exitDate) : null;
      console.log(model);
    }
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
      entryDate: model.entryDate ? model.entryDate : null,
      exitDate: model.exitDate ? model.exitDate : null,
    };
    params.hire_date = dayjs(params.hire_date).format('YYYY-MM-DD');
    await (isAdd ? createEmployee : updateEmployee)(params)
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
// const sendFn = (file: any) => {
//   const strs = file.map(ele => ele.path);
//   console.log(strs);
//   model.file_path = file;
// };
watch(visible, () => {
  if (visible.value) {
    handleInitModel();
    resetFields();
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
            <!-- 下拉 -->

            <AFormItem v-if="val.type == 'selectTree'" :label="val.title" :name="key">
              <ATreeSelect
                v-model:value="model[key]"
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
            <AFormItem v-if="val.type == 'select'" :label="val.title" :name="key">
              <DictSelect v-model:value="model[key]" :code="val.code || ''" :list-data="val.dictList || []" />
            </AFormItem>
            <AFormItem v-if="val.type == 'date'" :label="val.title" :name="key">
              <ADatePicker v-model:value="model[key]" class="w-100%" />
            </AFormItem>
            <AFormItem v-if="val.type == 'text'" :label="val.title" :name="key">
              <AInput v-model:value="model[key]" placeholder="请输入" :disabled="val.disabled" />
            </AFormItem>
            <AFormItem v-if="val.type == 'textarea'" :label="val.title" :name="key">
              <ATextarea
                v-model:value="model[key]"
                placeholder="请输入"
                :auto-size="{ minRows: val.minRows || 2, maxRows: val.minRows || 5 }"
              />
            </AFormItem>
            <AFormItem v-if="val.type == 'number'" :label="val.title" :name="key">
              <!-- <AInput v-model:value="model[key]" placeholder="请输入" /> -->
              <AInputNumber v-model:value="model[key]" :min="val.min || 1" :max="val.max || 10" class="w-100%" />
            </AFormItem>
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
  height: calc(70vh);
}
</style>
