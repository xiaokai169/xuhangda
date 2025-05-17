<script setup lang="ts">
import type { Dayjs } from 'dayjs';
import dayjs from 'dayjs';
import { computed, ref, watch } from 'vue';
import * as XLSX from 'xlsx';

import { useTableScroll } from '@/hooks/common/table';
import { ExportAttendanceRecordsMonth } from '@/service/api';
import { download } from '@/utils';

defineOptions({
  name: 'OperateModal',
});
const props = defineProps<{
  searchParams: any;
}>();
// 抽屉显示状态
const visible = defineModel<boolean>('visible', {
  default: false,
});
const exportAttenFn = () => {
  ExportAttendanceRecordsMonth({
    ...props.searchParams,
    dateStr: dayjs(selectMonth.value).format('YYYY-MM-DD'),
  }).then(res => {
    download(res, `${dayjs(selectMonth.value).format('YYYY年MM月')}考勤记录`);
  });
};
// 抽屉标题
const modalTitle = '签到详情';

const tableData = ref<any>([]);
const loading = ref<any>(false);
const error = ref<any>('');
const workbook = ref<any>();
const firstSheetName = ref<any>();
const columnsData = ref<any>();
const createObject = (keys: string[], values: any[]) =>
  keys.reduce(
    (obj, key, index) => {
      obj[key] = values[index] || '-';
      return obj;
    },
    {} as Record<string, any>,
  );
// 获取远程 Excel 数据
const fetchRemoteData = async () => {
  try {
    loading.value = true;
    error.value = '';

    // 1. 发起请求获取 ArrayBuffer
    const response: any = await ExportAttendanceRecordsMonth({
      ...props.searchParams,
      dateStr: dayjs(selectMonth.value).format('YYYY-MM-DD'),
    });
    const blob = response.data;
    // 2. 将 ArrayBuffer 转换为 Uint8Array
    const arrayBuffer = await blob.arrayBuffer();
    const uint8Array = new Uint8Array(arrayBuffer);

    // 3. 使用 XLSX 解析
    workbook.value = XLSX.read(uint8Array, { type: 'array' });

    // 4. 处理第一个工作表
    firstSheetName.value = workbook.value.SheetNames[0];
    const worksheet = workbook.value.Sheets[firstSheetName.value];

    // 5. 转换为 JSON 格式
    const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });

    // 6. 提取表头和数据
    // headers.value = jsonData[0];
    // tableData.value = jsonData.slice(1);
    // 获取header
    const headerColumns: any = jsonData[4];

    const bodyList = jsonData.slice(5, -2);
    columnsData.value = headerColumns.map((ele: any, i: number) => {
      let obj: any = {
        title: '',
        dataIndex: '',
        key: '',
        fixed: false,
      };
      if (typeof ele === 'number') {
        obj = {
          title: `${ele}日`,
          dataIndex: `day${ele}`,
          key: `day${ele}`,
          fixed: false,
        };
      } else {
        obj = {
          title: ele,
          dataIndex: `text${i + 1}`,
          key: `text${i + 1}`,
          fixed: i + 1 > 10 ? 'right' : 'left',
          width: { text1: 60, text2: 120, text3: 180, text4: 120 }[`text${i + 1}`],
        };
      }

      obj.align = 'center';
      return obj;
    });

    columnsData.value = columnsData.value.slice(0, -2);
    const keys = columnsData.value.map((ele: any) => ele.dataIndex);

    tableData.value = bodyList.map((ele: any) => {
      // ele.map
      return createObject(keys, ele);
    });

    //   const dateColumns = Array.from({ length: 31 }, (_, i) => ({
    //   title: `5月${i + 1}日`,
    //   dataIndex: `day${i + 1}`,
    //   key: `day${i + 1}`,
    // }));
  } catch (err) {
    error.value = `加载失败: ${err.message}`;
  } finally {
    loading.value = false;
  }
};
const monthFormat = 'YYYY/MM';
const selectMonth = ref<Dayjs>(dayjs(dayjs().format('YYYY-MM'), monthFormat));
async function handleInitModel() {
  loading.value = true;
  fetchRemoteData();
} // 需要安装 axios
watch(visible, () => {
  if (visible.value) {
    selectMonth.value = dayjs(dayjs(props.searchParams.signInDate).format('YYYY-MM'), monthFormat);
    handleInitModel();
  }
});
const changeFn = () => {
  handleInitModel();
};
</script>

<template>
  <AModal v-model:open="visible" wrap-class-name="custom-modal-wrap" :title="modalTitle" width="90%" :footer="null">
    <div>
      <AButton type="primary" ghost class="m-r-12px" @click="exportAttenFn">下载</AButton>
      <ADatePicker v-model:value="selectMonth" picker="month" @change="changeFn" />
      <ATable
        v-if="tableData.length"
        ref="tableWrapperRef"
        :scroll="{ x: 4000, y: 560 }"
        :data-source="tableData"
        :columns="columnsData"
      />

      <div v-if="loading" class="loading">加载中...</div>
      <div v-if="error" class="error">{{ error }}</div>
    </div>
  </AModal>
</template>

<style scoped>
.table-container {
  max-width: 100%;
  margin: 20px 0;
  overflow-x: auto;
}

.data-table-wrapper {
  max-height: 500px;
  /* 固定高度 */
  overflow-y: auto;
  /* 垂直滚动 */
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.data-table {
  width: 100%;
  border-collapse: collapse;
  table-layout: fixed;
  /* 固定列宽 */
}

.data-table th,
.data-table td {
  padding: 12px 15px;
  text-align: left;
  word-wrap: break-word;
}

.data-table thead {
  background: linear-gradient(135deg, #2c3e50, #3498db);
  color: white;
  font-weight: 600;
}

.data-table th {
  position: sticky;
  top: 0;
  z-index: 2;
  border-bottom: 2px solid #1a252f;
}

.data-table tbody tr:nth-child(even) {
  background-color: #f8f9fa;
}

.data-table tbody tr:hover {
  background-color: #e9ecef;
}

.data-table td {
  border-bottom: 1px solid #dee2e6;
}

.loading,
.error {
  padding: 15px;
  text-align: center;
  margin: 10px 0;
  border-radius: 4px;
}

.loading {
  background-color: #f0f0f0;
  color: #666;
}

.error {
  background-color: #ffebee;
  color: #d32f2f;
}

/* 响应式优化 */
@media (max-width: 768px) {
  .data-table {
    font-size: 14px;
  }

  .data-table th,
  .data-table td {
    padding: 8px 10px;
  }
}
</style>
