<script setup lang="ts">
import { reactive, ref, UnwrapRef, watch } from 'vue';
import { useAntdForm, useFormRules } from '@/hooks/common/form';
import { advacesSaveApi, getEmployeetList } from '@/service/api';
import dayjs from 'dayjs';
//导入接口

//导入公共方法

//导入组件

defineOptions({
  name: "ExportFile",
});
//props
const props = defineProps<{
  searchParams: any;
  operateType: any
}>()
function createDefaultModel(): any {
  return {
    id: '',
    employeeId: '',
    advanceDate: '',
    amount: '',
    purpose: '',
    promisedRepayDate: '',
    repaidAmount: '',
    notes: '',
  };
}
const model: any = reactive(createDefaultModel());

//emit
const emit = defineEmits(['submitted']);
const { formRef, validate } = useAntdForm();

const visible = defineModel<boolean>('visible', {
  default: false,
});
const { createRequiredRule } = useFormRules();
const rules: Record<any, App.Global.FormRule> = {
  advanceDate: createRequiredRule('借支日期不能为空'),
  employeeId: createRequiredRule('借支人不能为空'),
  amount: createRequiredRule('借支金额不能为空'),
};

const labelCol = { style: { width: '150px' } };
const wrapperCol = { span: 12 };
const loading = ref<boolean>(false)
const defaultDate = ref<any>()
const promisedRepayDate = ref<any>()

const saveFn = () => {

  model.advanceDate = defaultDate.value;
  model.promisedRepayDate = promisedRepayDate.value;

  validate().then(() => {
    loading.value = true;
    advacesSaveApi(model).then(res => {
      if (!res.error) {
        window.$message?.success('保存成功');
        emit('submitted');
        visible.value = false
      }
    }).finally(() => {
      loading.value = false;
    })
  })

  console.log(model);


}
const listDate = ref<any>([]);
getEmployeetList().then(res => {
  if (!res.error) {
    listDate.value = res.data.records
  }
})
watch(visible, () => {
  if (visible.value) {
    if (props.operateType === 'add') {
      delete rules.repaymentMethod
      defaultDate.value = dayjs();
      formRef.value?.resetFields();
    }
  }
})
//公共属性
//公共方法
//-----------------私有属性---------------------

//-----------------私有属性end---------------------
//生命周期
</script>
<template>
  <AModal v-model:open="visible" wrap-class-name="custom-modal-wrap" title="添加" width="40%">
    <AForm ref="formRef" :model="model" :rules="rules" :label-col="labelCol" :wrapper-col="wrapperCol">
      <AFormItem label="借支日期" name="advanceDate">
        <a-date-picker v-model:value="defaultDate" show-time format="YYYY-MM-DD HH:mm:ss" class="w-100%"
          />
      </AFormItem>

      <AFormItem label="借支人" name="employeeId">
        <SelectCom v-model="model.employeeId" showSearch :listDate="listDate" labelStr="name" valueStr="id"
         >
        </SelectCom>
      </AFormItem>
      <AFormItem label="借支金额" name="amount" class="w-100%">
        <a-input-number v-model:value="model.amount" :min="1" :max="100000" class="w-100%"
        />
      </AFormItem>

      <AFormItem label="借支说明" name="purpose" >
        <ATextarea v-model:value="model.purpose" placeholder="请输入借支说明"></ATextarea>
      </AFormItem>

    </AForm>
    <template #footer>
      <a-button key="back" @click="visible = false" :loading="loading">取消</a-button>
      <a-button key="submit" type="primary" @click="saveFn()" :loading="loading">保存</a-button>
    </template>


  </AModal>
</template>


<style lang="scss" scoped></style>
