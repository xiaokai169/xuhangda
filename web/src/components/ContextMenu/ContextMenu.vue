<script setup lang="ts">
import { defineEmits, defineProps } from 'vue';

const props = defineProps<{
  isVisible: boolean;
  x: number;
  y: number;
}>();

const emits = defineEmits<{
  (e: 'menu-item-click', option: string): void;
  (e: 'hide-menu'): void;
}>();

const handleMenuItemClick = (option: string) => {
  emits('menu-item-click', option);
  emits('hide-menu');
};

const hideMenu = () => {
  emits('hide-menu');
};
</script>

<template>
  <div v-if="isVisible" class="context-menu" :style="{ left: `${x}px`, top: `${y}px` }" @click="hideMenu">
    <ul>
      <li @click="handleMenuItemClick('Option 1')">选项 1</li>
      <li @click="handleMenuItemClick('Option 2')">选项 2</li>
      <li @click="handleMenuItemClick('Option 3')">选项 3</li>
    </ul>
  </div>
</template>

<style scoped>
.context-menu {
  position: absolute;
  background-color: white;
  border: 1px solid #ccc;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
  padding: 8px 0;
  z-index: 1000;
}

.context-menu ul {
  list-style-type: none;
  margin: 0;
  padding: 0;
}

.context-menu li {
  padding: 8px 16px;
  cursor: pointer;
}

.context-menu li:hover {
  background-color: #f0f0f0;
}
</style>
