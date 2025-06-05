<script setup lang="ts">
import { reactive, ref, UnwrapRef, watch } from 'vue';
import { useAntdForm, useFormRules } from '@/hooks/common/form';
import { getSalaryExportFile } from '@/service/api';
import { download } from '@/utils/index';
import ShowXlsx from './show-xlsx.vue'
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
}>()
function createDefaultModel(): any {
  return {
    orgName: '',
    subpackage: '',
    tableDate: '',
  };
}
const model: any = reactive(createDefaultModel());

//emit
const { formRef, validate } = useAntdForm();

const visible = defineModel<boolean>('visible', {
  default: false,
});
watch(visible,()=>{
  if(visible.value) {
    model.orgName = ''
    model.subpackage = ''

  }
})
const { createRequiredRule } = useFormRules();
const rules: Record<any, App.Global.FormRule> = {
  orgName: createRequiredRule('施工单位不能为空')
};

const labelCol = { style: { width: '150px' } };
const wrapperCol = { span: 12 };
const loading = ref<boolean>(false)
const xlsxVisible = ref<boolean>(false)
const blobDate = ref<any>()
const defaultDate = ref<any>(dayjs())
const previewClick = (str?: string) => {
  model.tableDate = defaultDate.value ? dayjs(defaultDate.value).format('YYYY-MM-DD') : dayjs().format('YYYY-MM-DD')
  validate().then(() => {
    loading.value = true;
    getSalaryExportFile({
      ...model,
      ...props.searchParams,
      dateStr: dayjs(props.searchParams.signInDate).format('YYYY-MM-DD')
    }).then(res => {
      loading.value = false;
      blobDate.value = res;
      if (str == 'down') {
        download(`${import.meta.env.VITE_SERVICE_PROXY_URL}${res.data.url}`, `${dayjs().format('YYYY-MM')}工资表`, 'url')
      } else {
        xlsxVisible.value = true;
      }


    }).finally(() => {
      loading.value = false;
    })
  });

}

//公共属性
//公共方法
//-----------------私有属性---------------------

//-----------------私有属性end---------------------
//生命周期
</script>
<template>
  <div>

    <AModal v-model:open="visible" wrap-class-name="custom-modal-wrap" title="导出" width="40%" :destroyOnClose="true">
      <AForm ref="formRef" :model="model" :rules="rules" :label-col="labelCol" :wrapper-col="wrapperCol">
        <AFormItem label="制表时间" name="tableDate">
          <a-date-picker v-model:value="defaultDate" />
        </AFormItem>
        <AFormItem label="施工单位" name="orgName">
          <AInput v-model:value="model.orgName" placeholder="请输入施工单位"></AInput>
        </AFormItem>
        <AFormItem label="分包单位" name="subpackage">
          <AInput v-model:value="model.subpackage" placeholder="请输入分包单位"></AInput>
        </AFormItem>

      </AForm>

      <template #footer>
        <a-button key="back" @click="visible = false" :loading="loading">取消</a-button>
        <a-button type="primary" @click="previewClick" :loading="loading">预览</a-button>
        <a-button key="submit" type="primary" @click="previewClick('down')" :loading="loading">下载</a-button>
      </template>
    </AModal>
    <ShowXlsx v-model:visible="xlsxVisible" :blobDate="blobDate" :search-params="props.searchParams" />
  </div>
</template>


<style lang="scss" scoped></style>
