<script setup lang="tsx">
import { useVModel } from '@vueuse/core';
import dayjs from 'dayjs';
import { reactive, ref, watch } from 'vue';

import { useAntdForm } from '@/hooks/common/form';
import { createProjectLog, updateProjectLog } from '@/service/api';
import { useAuthStore } from '@/store/modules/auth';

import UploadFile from './uploadFile.vue';
defineOptions({
  name: 'ProjectLogEdit',
});

// 父组件传递的值
type Props = {
  modelVale: any; // 操作类型
  id: any;
  projectName: any;
  pageType: any;
  logDetail: any;
};
const props = defineProps<Props>();
const emit = defineEmits(['update:modelVale', 'submitSuccess']);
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
const authStore = useAuthStore();
const model = reactive({
  projectName: '',
  projectId: '',
  date: dayjs(),
  content: '',
  attachments: [],
  weather: '',
});
// 关闭弹窗
const closeModal = () => {
  visible.value = false;
};
const fileList = ref<any>([]);
watch(
  () => props.modelVale,
  val => {
    if (val) {
      resetFields();
      if (props.pageType === 'add') {
        model.projectName = props.projectName;
        model.projectId = props.id;
        model.date = dayjs();
        model.content = '';
        model.attachments = [];
        model.weather = '';
        fileList.value = [];
      }
      if (props.pageType === 'edit') {
        const { projectName, projectId, date, content, attachments, weather } = props.logDetail;
        model.projectName = projectName;
        model.projectId = projectId;
        model.date = dayjs(date);
        model.content = content;
        model.attachments = attachments;
        model.weather = weather;
        fileList.value = attachments.map((ele: any, index: any) => {
          return {
            uid: index,
            name: `img_${index}`,
            status: 'done',
            url: ele,
            thumbUrl: ele,
          };
        });
        console.log(fileList.value);
      }
    }
  },
);
// 禁用今天及之前的日期
const disabledPastDate = (current: any) => {
  // 获取明天0点的时间（禁用所有今天及之前的日期）
  const tomorrow = dayjs().add(1, 'day').startOf('day');

  // 如果 current < 明天0点 则禁用（包含今天所有时间段）
  return current && current > tomorrow;
};
const uploadFileSend = (list: any) => {
  model.attachments = list.map((ele: any) => ele.url);
  console.log(fileList);
};
const { formRef, validate, resetFields } = useAntdForm();
const handleSubmit = async () => {
  await validate().then(async () => {
    loading.value = true;
    const params = {
      ...model,
      projectId: props.id,
      recorder: authStore.userInfo.id,
      date: dayjs(model.date).format('YYYY-MM-DD'),
    };
    if (props.pageType === 'add') {
      createProjectLog(params)
        .then(res => {
          loading.value = false;
          if (res.data) {
            window.$message?.success('添加成功');
            emit('submitSuccess');
            closeModal();
          }
        })
        .finally(() => {
          loading.value = false;
        });
    }
    if (props.pageType === 'edit') {
      updateProjectLog({ id: props.logDetail.id, body: params })
        .then(res => {
          loading.value = false;
          if (res.data) {
            window.$message?.success('修改成功');
            emit('submitSuccess');
            closeModal();
          }
        })
        .finally(() => {
          loading.value = false;
        });
    }
  });
};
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
              <ADatePicker
                v-model:value="model.date"
                class="w-100%"
                :disabled-date="disabledPastDate"
                :allow-clear="false"
              />
            </AFormItem>
          </ACol>
          <ACol :span="12">
            <AFormItem label="记录内容：" name="content">
              <ATextarea v-model:value="model.content" placeholder="请输入" :auto-size="{ minRows: 2, maxRows: 5 }" />
            </AFormItem>
          </ACol>
          <ACol :span="24">
            <AFormItem label="记录附件：">
              <UploadFile :files="fileList" @upload-file-send="uploadFileSend" />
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
