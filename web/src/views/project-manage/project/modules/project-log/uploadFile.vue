<script lang="ts" setup>
import { PlusOutlined } from '@ant-design/icons-vue';
import type { UploadProps } from 'ant-design-vue';
import { ref, watch } from 'vue';

import { uploadSingleFile } from '@/service/api';
const emit = defineEmits(['uploadFileSend']);
function getBase64(file: File) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = error => reject(error);
  });
}
const props = defineProps<{
  files: any;
}>();
watch(
  () => props.files,
  val => {
    console.log(val, '-------------');

    fileList.value = val;
  },
);
const fileList = ref<any>(props.files || []);
const previewVisible = ref(false);
const previewImage = ref('');
const previewTitle = ref('');

const handleCancel = () => {
  previewVisible.value = false;
  previewTitle.value = '';
};
const handlePreview = async (file: UploadProps['fileList'][number]) => {
  if (!file.url && !file.preview) {
    file.preview = (await getBase64(file.originFileObj)) as string;
  }
  previewImage.value = file.url || file.preview;
  previewVisible.value = true;
  previewTitle.value = file.name || file.url.substring(file.url.lastIndexOf('/') + 1);
};
const uploadList = ref<any>([]);
function customUpload(options: any) {
  const formData = new FormData();
  formData.append('file', options.file);
  uploadSingleFile(formData, options.file, (e: any) => {
    console.log(options.file, 'options.file');

    fileList.value?.forEach(ele => {
      if (ele.uid === options.file.uid) {
        if (e.percent > 100) {
          ele.status = 'loading';
        } else {
          ele.status = 'success';
        }
        // ele.status
      }
    });
  }).then(res => {
    uploadList.value?.push(res.data);
    const arr = fileList.value.map((ele: any) => {
      if (options.file.uid === ele.uid) {
        ele.url = res.data.path;
      }
      return ele;
    });

    emit('uploadFileSend', arr);
  });
}
</script>

<template>
  <div class="clearfix">
    <AUpload
      v-model:file-list="fileList"
      multiple
      list-type="picture-card"
      :custom-request="customUpload"
      @preview="handlePreview"
    >
      <div v-if="fileList.length < 8">
        <PlusOutlined />
        <div style="margin-top: 8px">上传</div>
      </div>
    </AUpload>
    <AModal
      :open="previewVisible"
      :title="previewTitle"
      :disabled="fileList.length > 8"
      :footer="null"
      @cancel="handleCancel"
    >
      <img alt="example" style="width: 100%" :src="previewImage" />
    </AModal>
  </div>
</template>

<style scoped>
/* you can make up upload button and sample style by using stylesheets */
.ant-upload-select-picture-card i {
  font-size: 32px;
  color: #999;
}

.ant-upload-select-picture-card .ant-upload-text {
  margin-top: 8px;
  color: #666;
}
</style>
