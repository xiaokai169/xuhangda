<script setup lang="ts">
import { reactive, ref, UnwrapRef, watch } from 'vue';
import { useAntdForm, useFormRules } from '@/hooks/common/form';
import {  getEmployeetList, updateAdvances } from '@/service/api';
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
  repaymentMethod: createRequiredRule('还款方式不能为空'),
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
      updateAdvances(model.id, {
        repaidAmount: model.repaidAmount,
        employeeId: model.employeeId,
        notes: model.notes,
        promisedRepayDate: dayjs(model.promisedRepayDate),
        repaymentMethod: model.repaymentMethod
      }).then(res => {
          loading.value = false;
        if (!res.error) {
          window.$message?.success('保存成功');
          emit('submitted');
          visible.value = false
        }
      }).finally(() => {
          loading.value = false;

      })
      return false;

  })

}
const listDate = ref<any>([]);
getEmployeetList().then(res => {
  if (!res.error) {
    listDate.value = res.data.records
  }
})
watch(visible, () => {
  if (visible.value) {
      defaultDate.value = dayjs(props.searchParams.advanceDate);
      promisedRepayDate.value = props.searchParams.promisedRepayDate ? dayjs(props.searchParams.promisedRepayDate) : dayjs();
      model.employeeId = props.searchParams.employeeId;
      model.amount = props.searchParams.amount;
      model.purpose = props.searchParams.purpose;
      model.notes = props.searchParams.notes;
      model.id = props.searchParams.id;
  }
})
//公共属性
//公共方法
//-----------------私有属性---------------------

//-----------------私有属性end---------------------
//生命周期
</script>
<template>
  <AModal v-model:open="visible" wrap-class-name="custom-modal-wrap" title="详情" width="40%">
    <AForm ref="formRef" :model="model" :rules="rules" :label-col="labelCol" :wrapper-col="wrapperCol">
      <AFormItem label="借支日期" name="advanceDate">
        <a-date-picker v-model:value="defaultDate" show-time format="YYYY-MM-DD HH:mm:ss" class="w-100%"
          :disabled=" true"  />
      </AFormItem>

      <AFormItem label="借支人" name="employeeId">
        <SelectCom v-model="model.employeeId" showSearch :listDate="listDate" labelStr="name" valueStr="id"
          :disabled="true" >
        </SelectCom>
      </AFormItem>
      <AFormItem label="借支金额" name="amount" class="w-100%">
        <a-input-number v-model:value="model.amount" :min="1" :max="100000" class="w-100%"
          :disabled="true"  />
      </AFormItem>
      <!-- <AFormItem label="还款金额" name="repaidAmount" class="w-100%" v-if="props.operateType !== 'add'">
        <a-input-number v-model:value="model.repaidAmount" :min="1" :max="100000" class="w-100%" />
      </AFormItem> -->
      <AFormItem label="还款日期" name="promisedRepayDate">
        <a-date-picker v-model:value="promisedRepayDate" class="w-100%" :disabled=" props.operateType === 'detail' ? true : false" />
      </AFormItem>
      <AFormItem label="备注" name="purpose" >
        <ATextarea v-model:value="model.purpose" placeholder="请输入备注" :readonly=" props.operateType === 'detail' ? true : false" ></ATextarea>
      </AFormItem>
      <AFormItem label="借支说明" name="purpose" >
        <ATextarea v-model:value="model.purpose" placeholder="请输入借支说明" :readonly=" props.operateType === 'detail' ? true : false" ></ATextarea>
      </AFormItem>
      <AFormItem label="还款方式" name="repaymentMethod" >
        <a-radio-group v-model:value="model.repaymentMethod" name="radioGroup" :disabled=" props.operateType === 'detail' ? true : false" >
          <!-- CASH // 现金
  BANK_TRANSFER // 银行转账
  ALIPAY // 支付宝
  WECHAT_PAY // 微信支付
  SALARY_DEDUCTION
  OTHER // 其他 -->
          <a-radio value="CASH">现金还款</a-radio>
          <!-- <a-radio value="BANK_TRANSFER">银行转账</a-radio> -->
          <a-radio value="SALARY_DEDUCTION">工资划扣</a-radio>
          <!-- <a-radio value="ALIPAY">支付宝</a-radio> -->
          <!-- <a-radio value="WECHAT_PAY">微信</a-radio> -->
          <!-- <a-radio value="OTHER">其他</a-radio> -->
        </a-radio-group>
      </AFormItem>
    </AForm>
    <template #footer>
      <a-button key="back" @click="visible = false" :loading="loading">取消</a-button>
      <a-button key="submit" type="primary" @click="saveFn()" :loading="loading" :disabled="props.operateType === 'detail'">保存</a-button>
    </template>


  </AModal>
</template>


<style lang="scss" scoped></style>
