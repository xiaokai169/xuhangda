<script setup lang="tsx">
import '@vue-office/excel/lib/index.css';

import VueOfficeExcel from '@vue-office/excel';
import { useVModel } from '@vueuse/core';

const props = defineProps<{
  modelValue: string;
  visible: boolean;
}>();
const emit = defineEmits(['update:modelValue', 'update:visible']);
const excelFile = useVModel(props, 'modelValue', emit);
const visible = useVModel(props, 'visible', emit);
</script>

<template>
  <AModal v-model:open="visible" width="100%" wrap-class-name="full-modal">
    <VueOfficeExcel v-if="excelFile" :src="excelFile" style="height: 100%"></VueOfficeExcel>
    <template #footer>
      <AButton key="back" @click="visible = false">取消</AButton>
    </template>
  </AModal>
</template>

<style lang="scss">
.full-modal {
  .ant-modal {
    max-width: 100%;
    top: 0;
    padding-bottom: 0;
    margin: 0;
  }

  .ant-modal-content {
    display: flex;
    flex-direction: column;
    height: calc(100vh);
  }

  .ant-modal-body {
    flex: 1;
  }
}
</style>
