<script setup lang="ts">
import { ref } from 'vue';

import { getFilesList } from '@/service/api';

import ImgCom from '../components/imgCom.vue';
// import XlsxCom from '../components/XlsxCom.vue';
const loading = ref<boolean>(false);
let that_path = '';
const arr = [
  {
    clickFn: () => {
      getFileFn(that_path);
    },
    name: '刷新',
  },
];
const menuList = ref<any>(arr);
const listDate = ref<any>([]);
const XlsxComRef = ref<any>();
const breadList = ref<any>([
  {
    name: '根目录',
    path: './upload',
    fullPath: './upload',
    type: 'directory',
  },
]);
let isRight: boolean = false;
const imgs = ['jpeg', 'png', 'gif', 'jpg', 'webp'];
const contextmenuFn = (item: any) => {
  isRight = true;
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
        },
      ];
    }
    const fileType = ['xls', 'xlsx'];
    if (fileType.includes(str)) {
      menuList.value = [
        {
          name: '打开',
          clickFn: () => {
            console.log(item);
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
  getFilesList(str || './upload').then(res => {
    listDate.value = res.data || [];
    loading.value = false;
  });
};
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
};
</script>

<template>
  <PageContainer :loading="loading">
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
          class="m-r-24px list-item"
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
    <!-- <XlsxCom ref="XlsxComRef"></XlsxCom> -->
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
}

.list-box {
  flex-flow: wrap;
  overflow: auto;
  height: calc(100% - 60px);
}
</style>
