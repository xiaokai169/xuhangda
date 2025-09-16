<script setup lang="ts">
import { computed, ref, toRefs } from 'vue';
import { useVModel } from '@vueuse/core';
import { debounce } from 'lodash-es';
defineOptions({
  name: 'SelectCom'
});
// props
const props = defineProps<{
  listDate: any;
  nameStr?: string;
  valueStr?: string;
  changeFn?: (e: any, item: any) => any;
  disabled?: boolean;
  readonly?: boolean;
  apiFn?: any;
  filterOption?: any;
  showSearch?: boolean;
  tags?: boolean;
}>();
const { nameStr, listDate, valueStr, changeFn, disabled, apiFn, showSearch, filterOption, tags } = toRefs(props);

// emit
// 公共属性
const selectVal =defineModel<string|number>();
// 公共方法
// -----------------私有属性---------------------
const searchStr = ref<string>('');
const fetchUser = debounce(value => {
  searchStr.value = value;
}, 300);
const getlistDate = computed(() => {
  if (searchStr.value.trim()) {
    return listDate.value.filter((item: any) => item[nameStr.value || 'name'].includes(searchStr.value));
  }
  return listDate.value;
});
// -----------------私有属性end---------------------
// 生命周期
</script>

<template>
  <ASelect
    ref="select"
    v-model:value="selectVal"
    :show-search="showSearch"
    :disabled="disabled || false"
    :readonly="readonly || false"
    :mode="tags ? 'tags' : undefined"
    :filter-option="false"
    @change="changeFn"
    @search="fetchUser"
  >
    <ASelectOption
      v-for="(item, index) in getlistDate"
      :key="index"
      :disabled="item.disabled || false"
      :value="item[valueStr || 'value']"
    >
      {{ item[nameStr || 'name'] }}
    </ASelectOption>
  </ASelect>
</template>

<style lang="scss" scoped></style>
