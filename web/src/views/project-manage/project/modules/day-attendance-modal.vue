<script setup lang="ts">
import { useVModel } from '@vueuse/core';
import { nextTick, ref, watch } from 'vue';

import Attendance from '@/views/attendance-manage/attendance/index.vue';
defineOptions({
  name: 'DayAttendance',
});
type Props = {
  value: boolean;
  dateStr?: string;
  status?:string;
  id?: string;
};
const props = defineProps<Props>();

const emit = defineEmits(['update:value']);
const visible = useVModel(props, 'value', emit);
const isModal = ref<boolean>(false);
watch(
  () => props.value,
  () => {
    setTimeout(() => {
      isModal.value = visible.value;
    }, 500);
  },
);
const modalTitle = '考勤详情';
</script>

<template>

  <AModal v-model:open="visible" wrap-class-name="full-modal" :title="modalTitle" width="100%"   :footer="null">
    <Attendance v-if="visible" :id="props.id" class="h-100%" :date-str="props.dateStr" :status="props.status"></Attendance>
  </AModal>
</template>

<style lang="scss" scoped></style>
