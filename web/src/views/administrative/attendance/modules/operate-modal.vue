<script setup lang="ts">
import { Tag } from 'ant-design-vue';
import type { Dayjs } from 'dayjs';
import { computed, ref, watch } from 'vue';

import { getAttendanceAll } from '@/service/api';

defineOptions({
  name: 'OperateModal',
});
const dateList = ref<any>([]);
// 是否请求中
const loading = ref(true);
// 父组件传递的值
type Props = {
  operateType: AntDesign.TableOperateType; // 操作类型
  rowData?: any; // 编辑数据
  orgList: any;
  id?: string;
  price: string;
};
const props = defineProps<Props>();
const getListData = (value: Dayjs) => {
  let listData;

  const attendanceDate = dateList.value.find((ele: any) => ele.attendance_date === value.format('YYYY-MM-DD'));
  if (attendanceDate) {
    listData = { type: 'warning', status: attendanceDate.signStatus };
  }

  return listData || {};
};
// 抽屉显示状态
const visible = defineModel<boolean>('visible', {
  default: false,
});

// 抽屉标题
const modalTitle = '签到详情';
// const ent = authStore.userInfo.organization;
// 初始化
function countThisMonthSignIns(signInDates: any) {
  // 获取当前日期
  const currentDate = new Date();
  const currentYear = currentDate.getFullYear();
  const currentMonth = currentDate.getMonth();
  let signInCount = 0;
  // 遍历签到日期数组
  signInDates.forEach((ele: any) => {
    // 将签到日期转换为日期对象
    const signInDate = new Date(ele.attendance_date);
    const signInYear = signInDate.getFullYear();
    const signInMonth = signInDate.getMonth();
    // 检查签到日期是否为本月
    if (signInYear === currentYear && signInMonth === currentMonth) {
      signInCount++;
    }
  });
  return signInCount;
}

const mothTotal = ref<number>();
const totalPrice = ref<string>();
const priceStr = ref<number>();
const getTotal = (list: any) => {
  priceStr.value = Number(props.price);
  mothTotal.value = countThisMonthSignIns(list);
  totalPrice.value = mothTotal.value * priceStr.value;
  console.log(list);
};
async function handleInitModel() {
  loading.value = true;
  getAttendanceAll(props.rowData.id)
    .then(res => {
      loading.value = false;
      dateList.value = res.data || [];
      getTotal(res.data);
    })
    .finally(() => {
      loading.value = false;
    });
}

// const sendFn = (file: any) => {
//   const strs = file.map(ele => ele.path);
//   console.log(strs);
//   model.file_path = file;
// };
watch(visible, () => {
  if (visible.value) {
    handleInitModel();
  }
});
</script>

<template>
  <AModal v-model:open="visible" wrap-class-name="custom-modal-wrap" :title="modalTitle" width="80%" :footer="null">
    <div class="flex">
      <p>本月累计签到：{{ mothTotal }}天</p>
      <p class="m-l-24px m-r-24px">本月累计工资：{{ totalPrice }}元</p>
      <p>人员单日工资：{{ priceStr }}元</p>
    </div>
    <ACalendar v-if="visible">
      <template #dateCellRender="{ current }">
        <div class="events text-right">
          <Tag v-if="getListData(current).status == '1'" :bordered="false" color="processing">已签到</Tag>
          <Tag v-if="getListData(current).status == '2'" :bordered="false" color="orange">请假</Tag>
          <Tag v-if="getListData(current).status == '3'" :bordered="false" color="red">旷工</Tag>
        </div>
      </template>
    </ACalendar>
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
