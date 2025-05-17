<script lang="ts" setup>
import { DocumentEditor } from '@onlyoffice/document-editor-vue';
import { onBeforeUnmount, ref } from 'vue';
const docEditor = ref<HTMLElement | null>(null);
const openFlag = ref<Boolean>(false);
const openFn = () => {
  openFlag.value = true;
};
const config = ref({
  document: {
    fileType: '', // 文件类型
    title: '', // 文件名称
    key: '', // 文档唯一值，同一个key二次渲染则取onlyoffice缓存
    url: '', // 文件地址
  },
  documentType: '', // 文档类型
  editorConfig: {
    callbackUrl: '', // 回调地址
    lang: 'zh-CN', // 中文设置
    customization: {
      forcesave: true, // 强保存
      autosave: false, // 自动保存
    },
  },
});
// 文档加载时
const onDocumentReady = () => {
  longPolling();
};
// 轮询文件修改状态
async function longPolling() {
  const fileName = StorageUtils.getLocalStorage('fileName');
  const lastModified = StorageUtils.getLocalStorage('lastModified');
  function poll() {
    axios
      .get(`http://xx/check?fileName=${fileName}&lastModified=${lastModified}`, {
        signal: controller.value.signal,
        timeout: 60000, // 设置长时间的超时时间
      })
      .then(async response => {
        const excelFolderPath = await StorageUtils.getLocalDB('tableFolderPath');
        if (response.data.state) {
          await ipcRendererInvoke('file-overwrite', excelFolderPath, fileName);
        }
        setTimeout(() => {
          poll();
        }, 3000);
      })
      .catch(() => {
        setTimeout(() => {
          poll();
        }, 3000);
      });
  }
  poll();
}

onBeforeUnmount(() => {
  // 终止请求
  controller.value.abort();
  // 销毁office实例
  window.DocEditor.instances.docEditor.destroyEditor();
});
defineExpose({ openFn });
</script>

<template>
  <AModal v-model:open="openFlag" width="100%" wrap-class-name="full-modal">
    <DocumentEditor
      ref="docEditor"
      document-server-url="xxxx"
      :config="config"
      :events_onDocumentReady="onDocumentReady"
    />
  </AModal>
</template>
