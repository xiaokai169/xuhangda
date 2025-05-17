<script setup lang="ts">
import dayjs from 'dayjs';
import { computed, ref, watch } from 'vue';

import { updateAttendance } from '@/service/api';
import { useAuthStore } from '@/store/modules/auth';

defineOptions({
  name: 'OperateModal',
});
const authStore = useAuthStore();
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
const overtimeHours = ref<any>(8);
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
      check_in_time: overtimeHours.value || 0,
      signInDate: dateStr.value,
      remarks: remark.value,
    };
  });
  updateAttendance(arr)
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
const workingHours = ref<any>(authStore.userInfo?.organization?.working_hours || 8);
const overtime = computed(() => overtimeHours.value - workingHours.value);
const getDate = () => {
  dateStr.value = props.date;
};
watch(visible, () => {
  if (visible.value) {
    getDate();
  }
});

const showSignBtn = () => {
  const exampleDate = dayjs(dateStr.value);
  const today = dayjs(); // 当前时间
  const isBeforeToday = exampleDate.isSame(today, 'day'); // 直接比较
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
        <ARadio v-if="showSignBtn()" :value="1">签到</ARadio>
        <ARadio v-if="!showSignBtn()" :value="2">补签</ARadio>
        <ARadio :value="4">请假</ARadio>
        <ARadio :value="5">矿工</ARadio>
      </ARadioGroup>
    </div>
    <div>
      <div v-if="signStatus == 1 || signStatus == 2">
        今日总工时：
        <AInputNumber
          id="inputNumber"
          v-model:value="overtimeHours"
          class="w-100%"
          :min="1"
          :max="24"
          placeholder="签到时长默认1"
        />
        今日正常班时：
        <AInput v-model:value="workingHours" readonly />
        今日加班时长：
        <AInput v-model:value="overtime" readonly />
      </div>

      <AInput
        v-if="signStatus == 2 || signStatus == 4 || signStatus == 5"
        v-model:value="remark"
        placeholder="补充说明"
      />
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
