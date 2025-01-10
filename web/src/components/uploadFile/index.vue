<script setup lang="ts">
import { message } from 'ant-design-vue';
import { ref } from 'vue';

import { getServiceBaseURL } from '@/utils/service';
import { localStg } from '@/utils/storage';
defineOptions({
  name: 'MyUpload',
});
const isHttpProxy = import.meta.env.DEV && import.meta.env.VITE_HTTP_PROXY === 'Y';

const { baseURL } = getServiceBaseURL(import.meta.env, isHttpProxy);
const action = `${baseURL}/upload/single-file`;
const token = localStg.get('token');
const headers = {
  Authorization: `Bearer ${token}`,
};
const emit = defineEmits(['sendFn']);
const props = defineProps({
  limit: {
    type: Number,
    defalult: 10,
  },
  isShowList: {
    type: Boolean,
    default: true,
  },
  multiple: {
    type: Boolean,
    default: true,
  },
  maxSize: {
    type: Number,
    default: 100,
  },
});
const validFileTypes = [
  'image/jpeg',
  'image/png',
  'image/gif',
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/vnd.ms-excel',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
];
// 上传前的验证函数
const beforeUpload = (file: any) => {
  const isFileTypeValid = validFileTypes.includes(file.type);
  if (!isFileTypeValid) {
    message.error('文件格式不对');
    return false;
  }
  return true;
};
const uploadListChange = (info: any) => {
  console.log(' info.fileList', info.fileList);

  emit('sendFn', info.fileList);
};
</script>

<template>
  <AUpload
    accept=".pdf,.word,.png,.jpeg,.gif,.xlsx"
    :action="action"
    :headers="headers"
    name="file"
    :before-upload="beforeUpload"
    list-type="picture-card"
    :show-upload-list="props.isShowList"
    :multiple="props.multiple"
    :limit="props.limit"
    :max-size="props.maxSize * 1024 * 1024"
    @change="uploadListChange"
  >
    <AButton>点击上传</AButton>
  </AUpload>
</template>

<style scoped></style>
