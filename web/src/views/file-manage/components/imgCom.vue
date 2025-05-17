<script setup lang="ts">
import '@/assets/icons/iconfont.js'; // 引入 SVG Sprite
import '@/assets/icons/iconfont.css'; // 基础样式（可选）

import { computed, ref } from 'vue';
const proxySrc = import.meta.env.VITE_SERVICE_PROXY_URL;
const props = defineProps<{
  files: { name: string; type: string; isChildren: boolean; fullPath: string; mimeType: string };
}>();
const imgs = ['jpeg', 'png', 'gif', 'jpg', 'webp'];
const yizhi = ['pdf', 'ppt', 'xls', 'xlsx', 'mp3', 'word', 'excel', 'txt', 'shipin', 'json', 'js'];
const getIconForFile = (str: string): string => {
  const arr = str ? str.split('.') : [];
  return arr.pop() || '';
};
const iconName = ref<string>('');
// 导入接口
const iconSrc = computed(() => {
  // eslint-disable-next-line vue/no-side-effects-in-computed-properties
  iconName.value = getIconForFile(props?.files?.name); // 自动返回 "pdf.svg"
  if (imgs?.includes(iconName.value)) {
    return props?.files?.fullPath;
  }

  if (yizhi.includes(iconName.value)) {
    return (
      {
        xls: 'Excel',
        xlsx: 'Excel',
      }[iconName.value] || 'unknownfile'
    ); // 需提前部署图标资源
  }
  return 'unknownfile';
});
const isFolder = computed(() => {
  return props.files.type === 'directory';
});
const isFolderContent = computed(() => {
  return props.files.isChildren;
});
// 导入公共方法

// 导入组件

defineOptions({
  name: 'ImgCom',
});
// props

// emit

// 公共属性
// 公共方法
// -----------------私有属性---------------------

// -----------------私有属性end---------------------
// 生命周期
</script>

<template>
  <div class="icon_box flex">
    <AImage
      v-if="imgs.includes(iconName)"
      style="object-fit: contain; margin: 0 auto"
      :width="100"
      :height="100"
      :src="`${proxySrc}\\${iconSrc}`"
    />
    <svg v-else class="icon" aria-hidden="true">
      <use v-if="isFolder && isFolderContent" :xlink:href="`#${'icon'}-kongwenjianjia1`" />
      <use v-if="isFolder && !isFolderContent" :xlink:href="`#${'icon'}-kongwenjianjia`" />
      <use v-if="!isFolder" :xlink:href="`#${'icon'}-${iconSrc}`" />
    </svg>
  </div>
</template>

<style lang="scss" scoped>
.icon {
  width: 100px;
  height: 100px;
  margin: 0 auto;
  fill: currentColor;
  /* 继承父级颜色 */
  overflow: hidden;
}

.img_box {
  width: 100px;
  height: 100px;
  object-fit: contain;
  cursor: pointer;
}
.icon_box {
  flex-flow: column;
  align-items: center;
}
</style>
