<script setup lang="ts">
import { reactive, ref, watch } from 'vue';
import '@vue-office/excel/lib/index.css';
import { download } from '@/utils/index';

import VueOfficeExcel from '@vue-office/excel'
import dayjs from 'dayjs';
defineOptions({
  name: 'OperateModal',
});
const props = defineProps<{
  searchParams?: any;
  blobDate?: any;
}>();
// 抽屉显示状态
const visible = defineModel<boolean>('visible', {
  default: false,
});

// 抽屉标题
const modalTitle = '签到详情';




const excelSrc = ref<any>()
const options = reactive({
  xls: false, // 预览xlsx文件设为false；预览xls文件设为true
  minColLength: 0, // excel最少渲染多少列，如果想实现xlsx文件内容有几列，就渲染几列，可以将此值设置为0.
  minRowLength: 0, // excel最少渲染多少行，如果想实现根据xlsx实际函数渲染，可以将此值设置为0.
  widthOffset: 10, // 如果渲染出来的结果感觉单元格宽度不够，可以在默认渲染的列表宽度上再加 Npx宽
  heightOffset: 10, // 在默认渲染的列表高度上再加 Npx高
  beforeTransformData: workbookData => {
    return workbookData;
  }, // 底层通过exceljs获取excel文件内容，通过该钩子函数，可以对获取的excel文件内容进行修改，比如某个单元格的数据显示不正确，可以在此自行修改每个单元格的value值。
  transformData: workbookData => {
    console.log(workbookData);

    return workbookData;
  }, // 将获取到的excel数据进行处理之后且渲染到页面之前，可通过transformData对即将渲染的数据及样式进行修改，此时每个单元格的text值就是即将渲染到页面上的内容
});
const loadingPage = ref(false)
async function handleInitModel() {
  loadingPage.value = true;
  console.log(props.blobDate.data);

  excelSrc.value = `${import.meta.env.VITE_SERVICE_PROXY_URL}${props.blobDate.data.url}`

} // 需要安装 axios
watch(visible, () => {
  if (visible.value) {
    // selectMonth.value = dayjs(dayjs(props.searchParams.signInDate).format('YYYY-MM'), monthFormat);
    handleInitModel();
  }
});
</script>

<template>
  <AModal v-model:open="visible"  wrap-class-name="full-modal" :title="modalTitle" width="100%" :loading="loadingPage" destroyOnClose>
    <div class="table-container">
      <VueOfficeExcel :src="excelSrc" :options="options" @rendered="() => console.log('渲染成功')"
        @error="(e) => console.error('错误', e)" style="width: 100%;" />
    </div>
    <template #footer>
      <AButton type="primary" @click="download(excelSrc,`${dayjs().format('YYYY-MM')}工资表`,'url')">下载</AButton>
      <AButton  @click="visible=false">取消</AButton>
    </template>
  </AModal>
</template>

<style >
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
.table-container {
  margin-top: 20px;
  overflow: auto;
  height:calc(100vh - 150px);
}

table {
  border-collapse: collapse;
  width: 100%;
}

th,
td {
  padding: 8px;
  text-align: left;
}
</style>
