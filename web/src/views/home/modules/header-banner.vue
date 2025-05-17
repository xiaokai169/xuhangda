<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';

import { I18nHome } from '@/constants/i18n';
import { getEmployeetList, getProjectList } from '@/service/api';
import { useAuthStore } from '@/store/modules/auth';
import { timeFix, welcomeWords } from '@/utils';

defineOptions({
  name: 'HeaderBanner',
});

const authStore = useAuthStore();

interface StatisticData {
  id: number;
  title: string;
  value: string;
}
const personNum = ref<number>(0);
const personList = ref<any>([]);
const getEmployeetListFn = () => {
  getEmployeetList().then(res => {
    if (res.data) {
      personNum.value = res.data.total || 0;
      personList.value = res.data.records || [];
    }
  });
};
getEmployeetListFn();
const projectNum = ref<number>(0);
getProjectList().then(res => {
  projectNum.value = res.data?.total || 0;
});
const statisticData = computed<StatisticData[]>(() => [
  {
    id: 0,
    title: I18nHome('projectCount'),
    value: String(projectNum.value),
  },
  // {
  //   id: 1,
  //   title: I18nHome('todo'),
  //   value: '4/16',
  // },
  // {
  //   id: 2,
  //   title: I18nHome('message'),
  //   value: '12',
  // },
  {
    id: 3,
    title: '通讯录',
    value: String(personNum.value),
  },
]);

// 获取实时天气信息
const fetchWeatherInfo = async () => {
  // https://www.seniverse.com/
  // const response = await fetch(`https://api.seniverse.com/v3/weather/now.json?key=${apiKey}&location=ip`);
  // if (toString(response.status) === import.meta.env.VITE_SERVICE_SUCCESS_CODE) {
  //   const result = get(await response.json(), 'results.[0]');
  //   weatherInfo.value = result;
  // }
};
const showFlag = ref<boolean>(false);
const showListFn = (item: any) => {
  if (item.id === 3) {
    showFlag.value = true;
  }
};
onMounted(() => {
  fetchWeatherInfo();
});
</script>

<template>
  <div>
    <ACard :bordered="false" class="card-wrapper">
      <ARow :gutter="[16, 16]">
        <ACol :span="24" :md="18">
          <div class="flex-y-center">
            <SoybeanAvatar />
            <div class="pl-12px">
              <h3 class="text-18px font-semibold">
                {{ `${timeFix()}，${authStore.userInfo.cnName}，${welcomeWords()}！` }}
              </h3>
            </div>
          </div>
        </ACol>
        <ACol :span="24" :md="6">
          <ASpace class="w-full justify-end" :size="24">
            <AStatistic
              v-for="item in statisticData"
              :key="item.id"
              class="whitespace-nowrap"
              :class="{ cursor: item.id === 3 }"
              v-bind="item"
              @click="showListFn(item)"
            />
          </ASpace>
        </ACol>
      </ARow>
    </ACard>
    <ADrawer
      v-model:open="showFlag"
      class="custom-class"
      root-class-name="root-class-name"
      :root-style="{ color: 'blue' }"
      title="通讯录"
      placement="right"
    >
      <AList item-layout="horizontal" :data-source="personList">
        <template #renderItem="{ item }">
          <AListItem>
            <AListItemMeta :description="`电话：${item.phone}`">
              <template #title>
                <a href="https://www.antdv.com/">{{ item.name }}</a>
              </template>
              <!--
 <template #avatar>
                <AAvatar src="https://joeschmoe.io/api/v1/random" />
              </template>
-->
            </AListItemMeta>
          </AListItem>
        </template>
      </AList>
    </ADrawer>
  </div>
</template>

<style scoped>
.cursor {
  cursor: pointer;
}
</style>
