<script setup lang="ts">
import dayjs from 'dayjs';
import { ref, watch } from 'vue';

import { createAttendance } from '@/service/api';

defineOptions({
  name: 'OperateModal',
});
// 是否请求中
const loading = ref(true);
// 父组件传递的值
type Props = {
  rowData?: any; // 编辑数据
  date: string;
};
const props = defineProps<Props>();
const emit = defineEmits(['submitted']);
// 抽屉显示状态
const visible = defineModel<boolean>('visible', {
  default: false,
});

// 抽屉标题
const modalTitle = '签到详情';
const signStatus = ref<any>(1);
const overtimeHours = ref<any>();
const remark = ref<any>();
const closeModal = () => {
  visible.value = false;
};

const handleSubmit = () => {
  loading.value = true;
  const arr: any = (props.rowData || []).map((item: any) => {
    return {
      employee_id: item.id,
      signStatus: String(signStatus.value),
      org_id: item.org.id,
      project_id: item.projectToEmployee[0].project_id,
      overtime_hours: overtimeHours.value || 0,
      signInDate: dateStr.value,
      remark: remark.value,
    };
  });
  createAttendance(arr)
    .then(res => {
      if (!res.error) {
        window.$message?.success('请求成功');
        emit('submitted');
      }
    })
    .finally(() => {
      loading.value = false;
    });
  closeModal();
};
const dateStr = ref<any>();
const getDate = () => {
  dateStr.value = props.date;
};
watch(visible, () => {
  if (visible.value) {
    getDate();
  }
});
const showBtn = () => {
  const today = dayjs(); // 当前时间
  const isBeforeToday = dayjs(dateStr.value).isBefore(today); // 直接比较
  return isBeforeToday;
};
</script>

<template>
  <AModal
    v-model:open="visible"
    wrap-class-name="custom-modal-wrap"
    :title="modalTitle"
    width="40%"
    @cancel="closeModal"
    @ok="handleSubmit"
  >
    <div class="m-b-12px">
      <ARadioGroup v-model:value="signStatus" name="radioGroup">
        <ARadio :value="1">签到</ARadio>
        <ARadio v-if="showBtn()" :value="2">补签</ARadio>
        <ARadio :value="3">加班</ARadio>
        <ARadio :value="4">请假</ARadio>
        <ARadio :value="5">矿工</ARadio>
      </ARadioGroup>
    </div>
    <div>
      <AInputNumber
        v-if="signStatus == 3"
        id="inputNumber"
        v-model:value="overtimeHours"
        class="w-100%"
        :min="1"
        :max="10"
        placeholder="请输入加班时长"
      />
      <AInput v-if="signStatus == 2" v-model:value="remark" placeholder="补充说明" />
      <AInput v-if="signStatus == 4" v-model:value="remark" placeholder="补充说明" />
      <AInput v-if="signStatus == 5" v-model:value="remark" placeholder="补充说明" />
    </div>
  </AModal>
</template>

<style scoped>
:deep(.ant-radio-button-wrapper) {
  display: none;
}
:deep(.ant-picker-calendar-date-content) {
  height: 60px !important;
}
:deep(.ant-form-item-label) {
  padding-left: 12px;
  width: 140px;
}
.sroll-wrapper {
  height: calc(70vh);
}
</style>
