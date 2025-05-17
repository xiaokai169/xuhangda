<script setup lang="ts">
import { Tag } from 'ant-design-vue';
import type { Dayjs } from 'dayjs';
import dayjs from 'dayjs';
import { computed, ref, watch } from 'vue';

import { getAttendanceAll } from '@/service/api';
import { useAuthStore } from '@/store/modules/auth';

defineOptions({
  name: 'OperateModal',
});
const authStore = useAuthStore();
const workingHours = ref<any>(authStore.userInfo?.organization?.working_hours || 8);

const dateList = ref<any>([]);
// 是否请求中
const loading = ref(true);
// 父组件传递的值
type Props = {
  operateType: AntDesign.TableOperateType; // 操作类型
  rowData?: any; // 编辑数据
  orgList: any;
  id?: string;
  price?: string;
};
const props = defineProps<Props>();
const getListData = (value: Dayjs) => {
  let listData;

  const attendanceDate = dateList.value.find((ele: any) => dayjs(ele.attendance_date).isSame(dayjs(value), 'day'));
  if (attendanceDate) {
    listData = {
      type: 'warning',
      status: attendanceDate.signStatus,
      overtime_hours: attendanceDate.check_in_time,
      remarks: attendanceDate.remarks,
    };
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
  let overtimeHoursAll = 0;
  // 遍历签到日期数组
  signInDates.forEach((ele: any) => {
    // 将签到日期转换为日期对象
    const signInDate = new Date(ele.attendance_date);
    const signInYear = signInDate.getFullYear();
    const signInMonth = signInDate.getMonth();
    overtimeHoursAll += ele.overtime_hours;
    // 检查签到日期是否为本月
    if (signInYear === currentYear && signInMonth === currentMonth) {
      signInCount++;
    }
  });
  return { signInCount, overtimeHoursAll };
}

const siginDay = ref<number>();
const overtime_wages = ref<number>();
const overtime = ref<number>();
const accumulated_wages = ref<number>();
const overtime_unit_price = ref<number>();
const priceStr = ref<number>();
const wages = ref<number>();
const getTotal = (item: any) => {
  siginDay.value = item.siginDay;
  overtime_wages.value = item.overtime_wages;
  overtime.value = item.overtime;
  accumulated_wages.value = item.accumulated_wages;
  overtime_unit_price.value = item.overtime_unit_price;
  priceStr.value = item.price;
  wages.value = item.wages;
};
async function handleInitModel(day: any) {
  loading.value = true;
  getAttendanceAll(props.rowData.id, day)
    .then(res => {
      loading.value = false;
      dateList.value = res.data.list || [];
      getTotal(res.data);
    })
    .finally(() => {
      loading.value = false;
    });
}
const changeDay = (e: any) => {
  handleInitModel(dayjs(e).format('YYYY-MM'));
};
// const sendFn = (file: any) => {
//   const strs = file.map(ele => ele.path);
//   console.log(strs);
//   model.file_path = file;
// };
watch(visible, () => {
  if (visible.value) {
    handleInitModel(dayjs(new Date()).format('YYYY-MM'));
  }
});
</script>

<template>
  <AModal v-model:open="visible" wrap-class-name="custom-modal-wrap" :title="modalTitle" width="80%" :footer="null">
    <div class="flex">
      <p>本月累计总工资：{{ accumulated_wages }}元</p>
      <div class="m-l-24px">
        <p>本月累计签到工资：{{ wages }}元</p>
        <p>本月累计加班工资：{{ overtime_wages }}元</p>
      </div>
      <div class="m-l-24px">
        <p>本月累计签到：{{ siginDay }}天</p>
        <p>本月累计加班时长：{{ overtime }}小时</p>
      </div>
      <div class="m-l-24px">
        <p>签到工资：{{ priceStr }}元/天</p>
        <p>加班工资：{{ overtime_unit_price }}元/时</p>
      </div>
      <!-- <p>人员单日加班工资：{{ jiaPriceStr }}元</p> -->
    </div>
    <ACalendar v-if="visible" @change="changeDay">
      <template #dateCellRender="{ current }">
        <div class="events text-right">
          <Tag v-if="getListData(current).status == '1'" :bordered="false" color="processing">已签到</Tag>

          <Tag v-if="getListData(current).status == '2'" :bordered="false" color="orange">补签</Tag>
          <Tag v-if="getListData(current).status == '4'" :bordered="false" color="orange">请假</Tag>
          <Tag v-if="getListData(current).status == '6'" :bordered="false" color="red">缺卡</Tag>
        </div>
        <div v-if="getListData(current).overtime_hours - workingHours > 1">
          <Tag :bordered="false" color="processing">
            加班:{{ getListData(current).overtime_hours - workingHours }}小时
          </Tag>
        </div>
        <div v-if="getListData(current).remarks">
          <Tag :bordered="false" color="processing">说明:{{ getListData(current).remarks }}</Tag>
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
