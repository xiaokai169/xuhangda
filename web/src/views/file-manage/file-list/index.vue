<script setup lang="ts">
// utils/download.js
import axios from 'axios';
import { ref } from 'vue';

import { getFilesList } from '@/service/api';

import ImgCom from '../components/imgCom.vue';
import XlsxCom from '../components/XlsxCom.vue';
import uploadPage from '../components/uploadPage.vue';

const downloadFile = (url, fileName = '') => {
  axios({
    url,
    method: 'GET',
    responseType: 'blob',
  })
    .then(response => {
      const blob = new Blob([response.data]);
      const downloadUrl = window.URL.createObjectURL(blob);
      const link = document.createElement('a');

      link.href = downloadUrl;
      link.download = fileName || url.split('/').pop();
      document.body.appendChild(link);
      link.click();

      // 清理资源
      window.URL.revokeObjectURL(downloadUrl);
      document.body.removeChild(link);
    })
    .catch(error => {
      console.error('下载失败:', error);
      throw new Error(`下载失败: ${error.message}`);
    });
};

const loading = ref<boolean>(false);
let that_path = '';
const arr = [
  {
    clickFn: () => {
      getFileFn(that_path);
    },
    name: '刷新',
  },
  // {
  //   clickFn: () => {
  //     addFolderFn(that_path);
  //   },
  //   name: '新增',
  // },
];
const menuList = ref<any>(arr);
const listDate = ref<any>([]);
const XlsxComRef = ref<any>();
const breadList = ref<any>([
  {
    name: '根目录',
    path: './upload/custom',
    fullPath: './upload/custom',
    type: 'directory',
  },
]);
let isRight: boolean = false;
const xlsxSrc = ref<string>('');
const visible = ref<boolean>(false);
const imgs = ['jpeg', 'png', 'gif', 'jpg', 'webp'];
const contextmenuFn = (item: any) => {
  isRight = true;
  console.log(item);

  if (item.type === 'directory') {
    menuList.value = [
      {
        clickFn: () => {
          console.log(item);

          enterFn(item);
        },
        name: '打开',
      },
    ];
  } else {
    // 图片
    const str = item.name.split('.').pop();
    if (imgs.includes(str)) {
      menuList.value = [
        {
          id: '01',
          name: '下载',
          clickFn: () => {
            downloadFile(`${import.meta.env.VITE_SERVICE_PROXY_URL}\\${item.fullPath}`, item.name);
          },
        },
      ];
    }
    const fileType = ['xls', 'xlsx'];
    if (fileType.includes(str)) {
      menuList.value = [
        {
          name: '打开',
          clickFn: () => {
            enterFn(item);
            // XlsxComRef.value.openFn(item);
          },
        },
        {
          name: '下载',
          clickFn: () => {
            if (item.name) {
              downloadFile(`${import.meta.env.VITE_SERVICE_PROXY_URL}\\${item.fullPath}`, item.name);
            }
            // XlsxComRef.value.openFn(item);
          },
        },
      ];
    }
  }

  setTimeout(() => {
    isRight = false;
  }, 500);
};
const rightClickFn = (item: any) => {
  if (!isRight) {
    menuList.value = arr;
  }
};
const getFileFn = (str?: string) => {
  loading.value = true;
  getFilesList(str || './upload/custom').then(res => {
    listDate.value = res.data || [];
    loading.value = false;
  });
};
// const addFolderFn = (str?: string) => {
//   loading.value = true;
//   getFilesList(str || './upload').then(res => {
//     listDate.value = res.data || [];
//     loading.value = false;
//   });
// };
getFileFn();
const enterFn = (item: any, index?: any): any => {
  if (item.type === 'directory') {
    if (index || index === 0) {
      breadList.value = breadList.value.filter((ele: any, i: any) => i < index);
    }
    breadList.value.push(item);
    that_path = item.fullPath;
    getFileFn(item.fullPath);
  }
  if (item.mimeType === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet') {
    visible.value = true;
    if(!item.fullPath.includes('http')) {
      xlsxSrc.value = `${window.location.origin}\\${item.fullPath}`;

    }else {
      xlsxSrc.value =item.fullPath;

    }
  }
};
const createdFolder = ()=>{
  console.log();

}
const isShowUp = ref<any>(false)
const uploadFile = ()=>{
  isShowUp.value = true;
}
</script>

<template>
  <PageContainer :loading="loading">
  <AButton class="m-b-12px" type="primary" @click="uploadFile" >上传</AButton>
  <AButton class="m-b-12px m-l-12px" type="primary" @click="createdFolder" >新建文件夹</AButton>
    <ABreadcrumb>
      <ABreadcrumbItem v-for="(item, index) in breadList" :key="item.path" @click="enterFn(item, index)">
        {{ item.name }}
      </ABreadcrumbItem>
    </ABreadcrumb>
    <ADivider />
    <ADropdown :trigger="['contextmenu']" @contextmenu="rightClickFn">
      <div class="list-box flex">
        <div
          v-for="(item, index) in listDate"
          :key="index"
          class="list-item"
          @click="enterFn(item)"
          @contextmenu="contextmenuFn(item)"
        >
          <ImgCom :files="item" />
          <ATooltip>
            <template #title>
              <span>{{ item.name }}</span>
            </template>
            <p class="text-center">{{ item.name }}</p>
          </ATooltip>
        </div>
      </div>
      <template #overlay>
        <AMenu>
          <AMenuItem v-for="(item, index) in menuList" :key="index" @click="item.clickFn(item)">
            {{ item.name }}
          </AMenuItem>
        </AMenu>
      </template>
    </ADropdown>
    <XlsxCom ref="XlsxComRef" v-model:visible="visible" v-model:modelValue="xlsxSrc"></XlsxCom>
    <uploadPage ref="XlsxComRef" v-model:uploadFlag="isShowUp" :id="that_path"></uploadPage>
  </PageContainer>
</template>

<style scoped>
.bg {
  background: #fff;
}

:deep(.ant-breadcrumb-link) {
  cursor: pointer;
}

.text-center {
  width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  cursor: pointer;
}

.list-item {
  width: calc(100% / 12);
  height: 120px;
}

.list-box {
  flex-flow: wrap;
  overflow: auto;
  height: calc(100% - 60px);
}
</style>
