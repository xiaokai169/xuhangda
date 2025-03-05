<script setup lang="tsx">
import { useVModel } from '@vueuse/core';
import { reactive, ref, watch } from 'vue';

import { getProjectLogList } from '@/service/api';

import UploadFile from './uploadFile.vue';
defineOptions({
  name: 'ProjectLogEdit',
});

// 父组件传递的值
type Props = {
  modelVale: any; // 操作类型
  id: any;
  projectName: any;
};
const props = defineProps<Props>();
const emit = defineEmits(['update:modelVale']);
const visible = useVModel(props, 'modelVale', emit);
// 是否请求中 --标记
const loading = ref(false);
// 标题
const modalTitle = '项目日志';
// 表单校验的 key
const rules = {
  content: {
    required: true,
    message: '日志内容不能为空',
  },
};
// 模态框中的基本数据
// 表单校验的 key
const selectList = ref<any>();
const model = reactive({
  projectName: '',
  projectId: '',
  content: '',
  attachments: [],
  weather: '',
});
// 关闭弹窗
const closeModal = () => {
  visible.value = false;
};
watch(
  () => props.modelVale,
  val => {
    model.projectName = props.projectName;
    // val &&
    // getProjectLogList({ projectId: props.id }).then(res => {
    //   selectList.value = res.data || [];
    //   console.log(selectList.value, '-----------');
    // });
  },
);
const uploadFileSend = (list: any) => {
  model.attachments = list.map((ele: any) => ele.path);
};
const handleSubmit = () => {};
// ----------------基本信息 结束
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
          <ACol :span="12">
            <AFormItem label="项目名称：">
              <AInput v-model:value="model.projectName" placeholder="请输入" readonly />
            </AFormItem>
          </ACol>
          <ACol :span="12">
            <AFormItem label="记录日期：">
              <AInput v-model:value="model.projectName" placeholder="请输入" readonly />
            </AFormItem>
          </ACol>
          <ACol :span="12">
            <AFormItem label="记录内容：">
              <AInput v-model:value="model.projectName" placeholder="请输入" readonly />
            </AFormItem>
          </ACol>
          <ACol :span="24">
            <AFormItem label="记录附件：">
              <UploadFile @upload-file-send="uploadFileSend" />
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
  width: 120px;
}

.sroll-wrapper {
  max-height: 70vh;
}
</style>
