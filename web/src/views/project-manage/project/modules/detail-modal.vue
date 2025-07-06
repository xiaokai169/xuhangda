<script setup lang="tsx">
import { SimpleScrollbar } from '@sa/materials';
import type { Dayjs } from 'dayjs';
import dayjs from 'dayjs';
import { ref, watch } from 'vue';

import { detailStatus, getAttendanceDetail, getEmployeetList } from '@/service/api';

import DayAttendance from './day-attendance-modal.vue';
import StatusEmployee from './statusEmployee.vue';
defineOptions({
  name: 'OperateModal',
});

// 父组件传递的值
type Props = {
  rowData?: any; // 编辑数据
  orgList: any;
  dictList: Api.SystemManage.ResourceDict;
};
const props = defineProps<Props>();
// 是否请求中 --标记
const loading = ref(false);
// ----------------基本信息
// 抽屉显示状态
const visible = defineModel<boolean>('visible', {
  default: false,
});
// 标题
const modalTitle = '项目考勤详情';

const selectList = ref<any>([]);
const totalDateList = ref<any>({});
const projectStatis = ref<any>({});
// 初始化
async function handleInitModel() {
  const { id, start_date, end_date } = props.rowData;
  rangeDate.value = [dayjs(start_date), dayjs(end_date)];
  console.log(rangeDate.value);

  getEmployeetList({ project_id: id, current: 1, size: 1000 }).then(res => {
    selectList.value = res.data?.records || [];
  });
  getProjectDetailFn(start_date, end_date);

  getAttendanceDetail({ project_id: id, start_date, end_date }).then(res => {
    const arr = res.data || [];

    arr.forEach((ele: any) => {
      totalDateList.value[dayjs(ele.date).format('YYYY-MM-DD')] = ele;
    });
  });
}
const getProjectDetailFn = (start_date: any, end_date: any) => {
  if (props.rowData.id) {
    detailStatus({ id: props.rowData.id, startDate: start_date, endDate: end_date }).then(res => {
      console.log(res);

      projectStatis.value = res.data || {};
    });
  }
};
const dayAttendanceFlag = ref<boolean>(false);
// 考勤日的点击事件
const dateStr = ref<string>();
const status = ref<string>();
const toDetail = (d: string, n: string) => {
  dateStr.value = d;
  status.value = n;
  // router.push(`/administrative/attendance?id=${props.rowData.id}&date=${d}`);
  dayAttendanceFlag.value = true;
};
// 关闭弹窗
const closeModal = () => {
  visible.value = false;
};
// 日期范围检查函数
const isDateInRange = (row: any) => {
  const now = dayjs(row.date); // 获取当前时间
  const thatDate = dayjs(); // 获取当前时间
  const start = dayjs(row.start_date); // 解析起始日期
  const end = dayjs(row.end_date); // 解析结束日期

  // 验证日期有效性
  if (!start.isValid() || !end.isValid()) return false;

  // 检查当前日期是否在范围内
  return now.isAfter(start) && now.isBefore(end) && now.isBefore(thatDate);
};
//  日期筛选
const rangeDate = ref<any>();
const changeFn = () => {
  getProjectDetailFn(dayjs(rangeDate.value[0]).format('YYYY-MM-DD'), dayjs(rangeDate.value[1]).format('YYYY-MM-DD'));
};
//  日期查询
const searchMonth = ref<any>();

const getMonths = (value: Dayjs) => {
  const localeData = value.localeData();
  const months = [];
  for (let i = 0; i < 12; i++) {
    months.push(localeData.monthsShort(value.month(i)));
  }
  return months;
};
const getYears = (value: Dayjs) => {
  const year = value.year();
  const years = [];
  for (let i = year - 10; i < year + 10; i += 1) {
    years.push(i);
  }
  return years;
};
const isEmployee = ref<boolean>(false);
//  显示筛选条件中得人员列表
const showEmployee = () => {
  isEmployee.value = true;
  console.log(projectStatis, '------------projectStatis--------------');
};
watch(visible, () => {
  if (visible.value) {
    handleInitModel();
  }
});
</script>

<template>
  <AModal
    v-model:open="visible"
    wrap-class-name="full-modal"
    :title="modalTitle"
    width="100%"
    :confirm-loading="loading"
    :footer="null"
    @cancel="closeModal"
  >
    <SimpleScrollbar class="sroll-wrapper">
      <ARow class="m-b-12px m-t-24px">
        <ACol :lg="12" :xs="24" class="flex">
          <p>项目名称：</p>
          <p>{{ rowData.project_name }}</p>
        </ACol>
        <ACol :lg="12" :xs="24" class="flex">
          <p>起止日期：</p>
          <p>{{ rowData.start_date }} ~ {{ rowData.end_date }}</p>
        </ACol>
      </ARow>
      <ARow class="m-b-24px">
        <ACol :lg="12" :xs="12" class="flex">
          <p>项目状态：</p>
          <p>{{ rowData.status_dict.name }}</p>
        </ACol>
        <ACol :lg="12" :xs="12" class="flex">
          <p>项目消耗工时：</p>
          <p class="cursor-pointer color-#22c55e" @click="showEmployee">{{ projectStatis.totalOvertime || 0 }}</p>
        </ACol>
      </ARow>

      <ACalendar>
        <template #headerRender="{ value: current, onChange }">
          <div class="flex justify-between">
            <div class="m-r-12px">
              筛选：
              <ARangePicker v-model:value="rangeDate" @change="changeFn" />
            </div>
            <div>
              <ARow>
                <ACol class="m-r-12px">
                  <ASelect
                    :dropdown-match-select-width="false"
                    class="my-year-select"
                    :value="String(current.year())"
                    @change="
                      newYear => {
                        onChange(current.year(+newYear));
                      }
                    "
                  >
                    <ASelectOption v-for="val in getYears(current)" :key="String(val)" class="year-item">
                      {{ val }}
                    </ASelectOption>
                  </ASelect>
                </ACol>
                <ACol>
                  <ASelect
                    :dropdown-match-select-width="false"
                    :value="String(current.month())"
                    @change="
                      selectedMonth => {
                        onChange(current.month(parseInt(String(selectedMonth), 10)));
                      }
                    "
                  >
                    <ASelectOption v-for="(val, index) in getMonths(current)" :key="String(index)" class="month-item">
                      {{ val }}
                    </ASelectOption>
                  </ASelect>
                </ACol>
              </ARow>
            </div>
          </div>
        </template>
        <template #dateCellRender="{ current }">
          <div v-if="Object.keys(totalDateList).includes(dayjs(current).format('YYYY-MM-DD'))" class="events">
            <p class="text-[#333]">总人数：{{ totalDateList[dayjs(current).format('YYYY-MM-DD')].total }}</p>
            <div class="flex justify-between">
              <p class="text-green" @click="toDetail(dayjs(current).format('YYYY-MM-DD'), 'QD_001')">
                出勤：{{ totalDateList[dayjs(current).format('YYYY-MM-DD')].presentCount }}
              </p>
              <p class="text-red" @click="toDetail(dayjs(current).format('YYYY-MM-DD'), 'QD_006')">
                缺勤：{{ totalDateList[dayjs(current).format('YYYY-MM-DD')].absentCount }}
              </p>
            </div>
            <p
              :class="{
                'text-green': totalDateList[dayjs(current).format('YYYY-MM-DD')].rate >= 80,
                'text-orgin':
                  totalDateList[dayjs(current).format('YYYY-MM-DD')].rate < 80 &&
                  totalDateList[dayjs(current).format('YYYY-MM-DD')].rate >= 50,
                'text-red': totalDateList[dayjs(current).format('YYYY-MM-DD')].rate < 50,
              }"
            >
              出勤率：{{ totalDateList[dayjs(current).format('YYYY-MM-DD')].rate }}%
            </p>
          </div>
          <div
            v-else-if="
              isDateInRange({ end_date: rowData.end_date, start_date: rowData.start_date, date: dayjs(current) })
            "
            @click="toDetail(dayjs(current).format('YYYY-MM-DD'), 'QD_006')"
          >
            <p class="text-red">缺勤</p>
          </div>
        </template>
      </ACalendar>
    </SimpleScrollbar>
    <DayAttendance
      :id="props.rowData.id"
      v-model:value="dayAttendanceFlag"
      :date-str="dateStr"
      :status="status"
    ></DayAttendance>
    <StatusEmployee v-model:visible="isEmployee" v-model:listDate="projectStatis"></StatusEmployee>
  </AModal>
</template>

<style scoped>
:deep(.ant-form-item-label) {
  padding-left: 12px;
  width: 120px;
}

.sroll-wrapper {
  max-height: 85vh;
  overflow: auto;
}

:deep(.ant-radio-group) {
  display: none;
}
</style>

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
