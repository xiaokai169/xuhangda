<script setup lang="ts">
import { useVModel } from '@vueuse/core';
import { reactive, toRefs, watch } from 'vue';

import { dictStore } from '@/store/modules/dict';

defineOptions({
  name: 'DictSelect',
});
const dictStoreObj = dictStore();
// 设置v-model  选中值后直接返给使用方

// 一进页面就获取字典
const props = defineProps<{
  value?: string;
  code?: string;
  labelStr?: string;
  valueStr?: string;
  listData?: any;
  disable?: boolean;
}>();
const emit = defineEmits(['update:value']);
const selectVal = useVModel(props, 'value', emit);
const { labelStr, valueStr, listData } = toRefs(props);
// 搜索弹窗定义
class ListObj {
  searchDictType: string | undefined;
  dictTypeList: any;
  list: any;
  constructor(list?: any) {
    this.getList(list);
  }
  getList(list?: any) {
    this.list = list || [];
    this.dictTypeList = list || [];
  }
  searchVal() {
    this.dictTypeList = this.list.filter((ele: any) => ele.name.includes(this.searchDictType));
  }
  // eslint-disable-next-line class-methods-use-this
  handleBlur() { }
  // eslint-disable-next-line class-methods-use-this
  handleFocus() { }
  // eslint-disable-next-line class-methods-use-this
  filterOption(input: string, option: any) {
    return option[labelStr.value || 'name'].includes(input);
  }
  // eslint-disable-next-line class-methods-use-this
  typeChange(e: any) {
    console.log(e);
  }
}
const list = reactive<any>(new ListObj());
const getDictList = async () => {
  if (props.code) {
    await dictStoreObj.getDictList(props.code);
    list.getList(dictStoreObj.dict[props.code] || []);
  }
};
watch(
  () => props.listData,
  () => {
    if (listData.value && listData.value.length) {
      list.getList(listData.value);
    } else {
      getDictList();
    }
  })

// emit
</script>

<template>
  <ASelect v-model:value="selectVal" show-search allow-clear placeholder="搜索" :options="list.dictTypeList"
    :field-names="{ label: labelStr || 'name', value: valueStr || 'code' }" :filter-option="list.filterOption"
    :disabled="props.disable" @focus="list.handleFocus" @blur="list.handleBlur" @change="list.typeChange"></ASelect>
</template>

<style lang="scss" scoped></style>
