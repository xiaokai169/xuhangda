<script setup lang="ts">
import { assign, random } from 'lodash-es';
import { onMounted, reactive, ref } from 'vue';

import { getProjectList, getProjectStatisList } from '@/service/api';
import { useAuthStore } from '@/store/modules/auth';

import ChartCard from './chart-card.vue';

defineOptions({
  name: 'SalesVolume',
});
const authStore = useAuthStore();

// 数据加载状态
const loading = ref(false);

const state = reactive({
  total: 0,
  totalPrice: 0,
  totalTime: 0,
  personProce: 0,
  expenditureForProcurement: 0,
});
const projectNum = ref<any>(0);
const getProjectListNum = () => {
  getProjectList({ org_id: authStore.userInfo.orgId }).then((res: any) => {
    projectNum.value = res.data.records.length || 0;
  });
};
getProjectListNum();
const totalPrice = ref<number>(0);
const personProce = ref<number>(0);
const expenditureForProcurement = ref<number>(0);
const totalTime = ref<number>(0);
const projectAll = () => {
  getProjectStatisList().then((res: any) => {
    (res.data.records || []).forEach((ele: any) => {
      expenditureForProcurement.value += Number(ele.expenditureForProcurement);
      totalPrice.value += Number(ele.expenditureForProcurement) + Number(ele.naturalWages) + Number(ele.overtimeWage);
      personProce.value += Number(ele.naturalWages) + Number(ele.overtimeWage);
      totalTime.value += Number(ele.totalTime);
    });
  });
};
projectAll();
// 更新数据
const updateState = () => {
  getProjectListNum();
  assign(state, {
    total: projectNum.value,
    totalPrice: totalPrice.value,
    totalTime: totalTime.value,
    personProce: personProce.value,
    expenditureForProcurement: expenditureForProcurement.value,
  });
};

// 重新挂载组件
const reloadComponent = () => {
  loading.value = true;
  setTimeout(() => {
    loading.value = false;
    updateState();
  }, 1200);
};

onMounted(() => {
  reloadComponent();
});
</script>

<template>
  <ChartCard title="项目数量" :total="projectNum" :loading="loading">
    <template #extra>
      <ATooltip title="重新加载">
        <div class="cursor-pointer" @click="reloadComponent">
          <SvgIcon icon="ri:reset-left-fill" />
        </div>
      </ATooltip>
    </template>
    <template #footer>
      <CountTo prefix="人员总工时：" :end-value="state.totalTime" class="text-12px text-black dark:text-white" />
    </template>
    <div class="h-[60px]">
      <ASpace>
        <CountTo prefix="项目总支出：" :end-value="state.totalPrice" class="text-12px text-black dark:text-white" />

        <CountTo
          prefix="人员工资支出："
          :end-value="state.personProce"
          class="m-l-12px text-12px text-black dark:text-white"
        />
        <CountTo
          prefix="采购支出："
          :end-value="state.expenditureForProcurement"
          class="m-l-12px text-12px text-black dark:text-white"
        />
      </ASpace>
      <ADivider />
    </div>
  </ChartCard>
</template>
