<script setup lang="tsx">
import { PlusOutlined } from '@ant-design/icons-vue';
import { ref } from 'vue';

import { delProject, getDict, getOrganazationList, getProjectList } from '@/service/api';
import { PROJECT } from '@/enum/auth';

import DetailModal from './modules/detail-modal.vue';
import OperateModal from './modules/operate-modal.vue';
import ProjectLog from './modules/project-log/index.vue';
import { useAuth } from '@/hooks/business/auth';
// 需要用到字典
const dictList = ref<any>();
const getDictFn = async (str: string) => {
  const result = await getDict({ type: str });
  dictList.value = result.data || [];
};
getDictFn('XMYXJ');
const { hasAuth } = useAuth();

// 需要用到公司列表
const orgList = ref<any>();
const getOrgList = async () => {
  const { error, data } = await getOrganazationList();
  if (!error) {
    orgList.value = data.records;
  }
};
getOrgList();

// 编辑的数据
const editingData = ref<Api.Project.ResourceProject | null>(null);
const listDate = ref<any>([]);
const getList = () => {
  getProjectList({
    current: 1,
    size: 1000,
  }).then(res => {
    listDate.value = res.data?.records || [];
    listDate.value = listDate.value.filter((ele: any) => ele.type !== 'add');
    if(hasAuth(PROJECT.ADD)) {
      listDate.value.push({
        type: 'add',
      });
    }
  });
};
getList();
const drawerVisible = ref<any>(false);
const getTitle = (item: any, index: any) => {
  if (item.type !== 'add') {
    return `项目 ${index + 1}`;
  }
  return '';
};
const operateType = ref<any>('add');
const isShowDetail = ref<any>(false);
const isShowLog = ref<any>(false);
// eslint-disable-next-line consistent-return
const handleAdd = (type: any, item?: any) => {
  if (type === 'del') {
    delProject(item.id).then((res: any) => {
      getList();
    });
    return false;
  }
  editingData.value = item;
  operateType.value = type;
  drawerVisible.value = true;
};

const toDetail = (item: any) => {
  isShowDetail.value = true;
  editingData.value = item;
};
function getDateStatus(startDateStr: string, endDateStr: string): '001' | '002' | '003' {
  const currentDate: Date = new Date();
  const startDate: Date = new Date(startDateStr);
  const endDate: Date = new Date(endDateStr);
  if (currentDate < startDate) {
    return '001';
  } else if (currentDate >= startDate && currentDate <= endDate) {
    return '002';
  }
  return '003';
}

const getStatusFn = (item: any) => {
  return getDateStatus(item.start_date, item.end_date);
};
const projectId = ref<any>();
const projectName = ref<any>();
const toLog = (item: any) => {
  projectId.value = item.id;
  projectName.value = item.project_name;
  console.log(item);

  isShowLog.value = true;
};
const getTotalFn = (item: any, flag?: number) => {
  if (!flag) {
    return Number(item.expenditureForProcurement) + Number(item.naturalWages) + Number(item.overtimeWage);
  }
  if (flag === 1) {
    return Number(item.expenditureForProcurement);
  }
  if (flag === 2) {
    return Number(item.naturalWages) + Number(item.overtimeWage);
  }
};
</script>

<template>
  <PageContainer>
    <!-- 顶部搜索 -->
    <!-- 右侧操作区 -->
    <!--
 <template #extra>
      <TableHeaderOperation
        v-model:columns="columnChecks"
        :disabled-delete="checkedRowKeys.length === 0"
        :loading="loading"
        :add-btn="hasAuth(MENU.ADD)"
        @add="handleAdd"
        @refresh="getData"
      />
    </template>
-->
    <div class="relative flex flex-wrap">
      <ACard
        v-for="(item, index) in listDate"
        :key="index"
        :title="getTitle(item, index)"
        class="m-b-12px m-r-12px w-24% cursor-pointer"
        :class="{ addClass: item.type === 'add' }"
      >
        <template v-if="item.type != 'add'" #extra>
          <p class="text-12px text-[#22c55e]" @click="toLog(item)">日志</p>
        </template>
          <div v-if="item.type != 'add'">
            <h4 class="text-#22c55e" @click="toDetail(item)">项目名称：{{ item.project_name }}</h4>

            <div class="flex justify-between">
              <h4>投入人员：{{ item.projectToEmployee.length || 0 }}人</h4>
              <h4>投入工时：{{ item.project_statistics[0].totalTime || 0 }}小时</h4>
            </div>
            <div class="flex justify-between">
              <h4>总共支出：{{ getTotalFn(item.project_statistics[0]) || 0 }}元</h4>
              <h4>采购支出：{{ getTotalFn(item.project_statistics[0], 1) || 0 }}元</h4>
            </div>
            <h4>人员支出：{{ getTotalFn(item.project_statistics[0], 2) || 0 }}元</h4>

            <div class="m-b-12px m-t-6px flex">
              <p class="w-70px">起止日期：</p>
              <p class="flex-1">{{ item.start_date }} ~ {{ item.end_date }}</p>
            </div>

            <p v-if="getStatusFn(item) === '002'" class="flex items-center">
              <span class="radio m-r-12px block h-10px w-10px border-rd-[50%] bg-#22c55e"></span>
              进行中
            </p>
            <p v-if="getStatusFn(item) === '003'" class="flex items-center">
              <span class="radio m-r-12px block h-10px w-10px border-rd-[50%] bg-#22c55e"></span>
              已完成
            </p>
            <p v-if="getStatusFn(item) === '001'" class="flex items-center">
              <span class="radio m-r-12px block h-10px w-10px border-rd-[50%] bg-#ccc"></span>
              未开始
            </p>
            <AButton @click="handleAdd('edit', item)" type="primary" class="m-r-12px" v-if="hasAuth(PROJECT.EDIT,item.organization.id)">编辑</AButton>
             <APopconfirm title="是否删除?" ok-text="确定" cancel-text="取消" @confirm="handleAdd('del', item)">
                <AButton type="primary" v-if="hasAuth(PROJECT.DELETE,item.organization.id)">删除</AButton>
              </APopconfirm>
          </div>
          <div v-else class="h-100% flex items-center justify-center">
            <PlusOutlined class="text-48px text-#666" @click="handleAdd('add')" />
          </div>
          <!-- <template #overlay>
            <AMenu>
              <AMenuItem key="2" @click="handleAdd('edit', item)">编辑</AMenuItem>
              <APopconfirm title="是否删除?" ok-text="确定" cancel-text="取消" @confirm="handleAdd('del', item)">
                <AMenuItem key="3">删除</AMenuItem>
              </APopconfirm>
            </AMenu>
          </template> -->
      </ACard>
    </div>
    <!-- 表格 -->
    <!--
 <ATable
      ref="tableWrapperRef"
      :columns="columns"
      :data-source="data"
      size="small"
      :scroll="scrollConfig"
      :loading="loading"
      row-key="id"
      :pagination="false"
      class="h-full"
    />
-->

    <!-- 操作弹窗 -->
    <OperateModal
      v-model:visible="drawerVisible"
      :operate-type="operateType"
      :row-data="editingData"
      :dict-list="dictList"
      :org-list="orgList"
      @submitted="getList"
    />
    <DetailModal
      v-model:visible="isShowDetail"
      :row-data="editingData"
      :dict-list="dictList"
      :org-list="orgList"
      @submitted="getList"
    ></DetailModal>
    <ProjectLog
      :id="projectId"
      v-model:modelVale="isShowLog"
      :project-name="projectName"
      @submitted="getList"
    ></ProjectLog>
  </PageContainer>
</template>

<style scoped lang="scss">
.addClass {
  :deep(.ant-card-body) {
    height: 100%;
  }

  :deep(.ant-card-body) {
    position: relative;
  }
}

.absolute {
  box-shadow: 0 0 8px 0px rgba(0, 0, 0, 0.2);
}
</style>
