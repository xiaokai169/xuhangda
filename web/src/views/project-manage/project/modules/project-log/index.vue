<script setup lang="tsx">
import { useVModel } from '@vueuse/core';
import { ref, watch } from 'vue';

import { getProjectLogList } from '@/service/api';

import OperationModal from './operate-modal.vue';
defineOptions({
  name: 'ProjectLogOperateModal',
});

// 父组件传递的值
type Props = {
  modelVale: any; // 操作类型
  id: any;
  projectName: any;
};
const props = defineProps<Props>();
const emit = defineEmits(['update:modelVale']);
const visible = useVModel(props, 'modelVale', emit);
// 是否请求中 --标记
const loading = ref(false);
const showEdit = ref(false);
// 标题
const modalTitle = '项目日志';
// 模态框中的基本数据
// 表单校验的 key
const selectList = ref<any>();
const columns = [
  {
    title: '项目名称',
    dataIndex: 'projectName',
    key: 'projectName',
  },
  {
    title: '记录内容',
    dataIndex: 'content',
    key: 'content',
  },
  {
    title: '记录日期',
    dataIndex: 'date',
    key: 'date',
  },
  {
    width: '120px',
    title: '操作',
    align: 'center',
    dataIndex: 'opr',
    key: 'opr',
  },
];
// 关闭弹窗
const closeModal = () => {
  visible.value = false;
};
const getLogList = () => {
  getProjectLogList({ projectId: props.id }).then(res => {
    selectList.value = res.data || [];
  });
};
watch(
  () => props.modelVale,
  val => {
    val && getLogList();
  },
);
const handleSubmit = () => {};
const pageType = ref<any>('add');
const addFn = () => {
  showEdit.value = true;
  pageType.value = 'add';
};
const logDetail = ref<any>();
const Editor = (item: any) => {
  showEdit.value = true;
  pageType.value = 'edit';
  console.log(item);

  logDetail.value = item;
};
// ----------------基本信息 结束
</script>

<template>
  <AModal
    v-model:open="visible"
    wrap-class-name="custom-modal-wrap"
    :title="modalTitle"
    width="80%"
    :confirm-loading="loading"
    :footer="null"
    @cancel="closeModal"
    @ok="handleSubmit"
  >
    <span class="m-r-12px">项目名称：{{ props.projectName }}</span>
    <AButton type="primary" @click="addFn">新增日志</AButton>
    <ATable
      ref="tableRef"
      :columns="columns"
      :data-source="selectList"
      size="small"
      row-key="id"
      :pagination="false"
      class="h-full"
    >
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'opr'">
          <AButton type="primary" @click="Editor(record)">编辑</AButton>
        </template>
      </template>
    </ATable>
  </AModal>
  <OperationModal
    :id="props.id"
    v-model:modelVale="showEdit"
    :project-name="props.projectName"
    :log-detail="logDetail"
    :page-type="pageType"
    @submit-success="getLogList"
  ></OperationModal>
</template>

<style scoped>
:deep(.ant-form-item-label) {
  padding-left: 12px;
  width: 120px;
}

.sroll-wrapper {
  max-height: 70vh;
}
</style>
