<script setup lang="ts">
// 抽屉显示状态
const visible = defineModel<boolean>('visible', {
  default: false,
});
const listDate = defineModel<any>('listDate');
const columns = [
  {
    title: '姓名',
    dataIndex: 'name',
    key: 'name',
  },
  {
    title: '工时',
    dataIndex: 'emloyessTotal',
    key: 'emloyessTotal',
  },
];
const modalTitle = '人员筛选工时记录';
</script>

<template>
  <AModal v-model:open="visible" :title="modalTitle" width="30%" :footer="null">
    <ATable
      :data-source="listDate?.details?.projectToEmployee || []"
      :columns="columns"
      :pagination="false"
      :scroll="{ y: 500 }"
    />
  </AModal>
</template>

<style lang="less"></style>
