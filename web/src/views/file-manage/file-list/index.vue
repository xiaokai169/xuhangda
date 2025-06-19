<script setup lang="tsx">
// utils/download.js
import axios from 'axios';
import { ref } from 'vue';

import { getFilesList, createdFolder,deleteFileApi } from '@/service/api';
import { Modal, Input, message, Popconfirm, Button } from 'ant-design-vue';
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
const handleDelete = (path:string,name:string)=>{

}
const deleteFile = (path:string,name:string)=>{
    <Popconfirm title="是否删除" onConfirm={() => handleDelete(path,name)}>
      <Button danger size="small">
        是
      </Button>
    </Popconfirm>
}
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
    }else {
      menuList.value = [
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
  if(!menuList.value.some((ele:any)=>ele.name==='删除')) {
      menuList.value.push( {
          name: '删除',
          clickFn: () => {
            if (item.name) {
             Modal.confirm({
            title: '确定要删除该文件?',
            okText: '是',
            cancelText: '否',
            async onOk(e) {
            const {error} = await deleteFileApi(item.fullPath)
            console.log(error);

            if(!error) {
              message.success('删除成功')
              getFileFn(that_path)
            }else {
               message.warning('删除失败')
              e.preventDefault(); // 阻止弹窗关闭
            }

            },
            onCancel() {
              console.log('Cancel');
            },
          });
            // XlsxComRef.value.openFn(item);
          }
        },
        })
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
    if (!item.fullPath.includes('http')) {
      xlsxSrc.value = `${window.location.origin}\\${item.fullPath}`;

    } else {
      xlsxSrc.value = item.fullPath;

    }
  }
};
const folderName = ref<any>()
const disabled = ref<any>(true)
const createdFolderClick = () => {

  Modal.confirm({
    title: '创建文件夹',
    content: <div>
      <Input v-model:value={folderName.value} placeholder="请输入" ></Input>
    </div>,
    okText:'确定',
    cancelText:'取消',

   async onOk(e) {
    if (!folderName.value) {
      message.warning('内容不能为空！');
       e.preventDefault(); // 阻止弹窗关闭
    }
   const { error } = await createdFolder(that_path,folderName.value)
    if(!error) {
      message.success('添加成功')
    getFileFn(that_path);
      close(); // 校验通过后手动关闭
    }else {
      message.warning(error?.response?.data?.msg)
       e.preventDefault(); // 阻止弹窗关闭
    }
    },
    onCancel() {
      folderName.value =''
      console.log('Cancel');
    },
  });

}
const sendSuccess = ()=>{
  getFileFn(that_path)
}
const isShowUp = ref<any>(false)
const uploadFile = () => {
  isShowUp.value = true;
}
</script>

<template>
  <div>
    <PageContainer :loading="loading" style="height: 100%;">
      <AButton class="m-b-12px" type="primary" @click="uploadFile">上传</AButton>
      <AButton class="m-b-12px m-l-12px" type="primary" @click="createdFolderClick">新建文件夹</AButton>
      <ABreadcrumb>
        <ABreadcrumbItem v-for="(item, index) in breadList" :key="item.path" @click="enterFn(item, index)">
          {{ item.name }}
        </ABreadcrumbItem>
      </ABreadcrumb>
      <ADivider />
      <ADropdown :trigger="['contextmenu']" @contextmenu="rightClickFn">
        <div class="list-box flex">
          <div v-for="(item, index) in listDate" :key="index" class="list-item" @click="enterFn(item)"
            @contextmenu="contextmenuFn(item)">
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
    </PageContainer>
    <uploadPage ref="XlsxComRef" v-model:uploadFlag="isShowUp" @sendSuccess="sendSuccess" :id="that_path"></uploadPage>

  </div>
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
  padding: 12px;
}

.list-box {
  flex-flow: wrap;
  align-items: flex-start;
  overflow: auto;
}
</style>
