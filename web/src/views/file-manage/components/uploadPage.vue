<template>
  <a-modal v-model:open="modal1Visible" style="width: 60%; top: 20px;" :footer="null">
    <div class="upload-container">
      <!-- 自定义拖拽区域 -->
      <div class="drop-zone" @dragover.prevent="handleDragOver" @dragleave="handleDragLeave" @drop.prevent="handleDrop"
        :class="{ 'drag-active': isDragActive }">
        <p class="drag-icon">
          <a-icon type="inbox" />
        </p>
        <p class="drag-text">拖拽文件和文件夹到此处上传</p>
        <p class="drag-hint">支持常见文档、图片、视频格式，最大支持5GB文件</p>
        <input type="file" id="file-upload" hidden multiple @change="handleFileSelect" ref="fileInput">
        <!-- <input type="file" id="folder-upload" hidden webkitdirectory mozdirectory @change="handleFolderSelect"
          ref="folderInput"> -->
        <div class="upload-actions">
          <a-button type="primary" class="action-button" @click="$refs.fileInput.click()">
            <a-icon type="file" />
            选择文件
          </a-button>
          <!-- <a-button type="dashed" class="action-button" @click="$refs.folderInput.click()">
            <a-icon type="folder" />
            选择文件夹
          </a-button> -->
        </div>
      </div>

      <a-list :data-source="uploadList" class="upload-list" :locale="{ emptyText: '暂无上传文件' }">
        <template #renderItem="{ item }">
          <a-list-item class="upload-item">
            <div class="file-icon">
              <a-icon v-if="item.isDirectoryEntry" type="folder"
                style="color: #1890ff; font-size: 24px; margin-right: 12px;" />
              <a-icon v-else :type="getFileIcon(item.name)" style="font-size: 24px; margin-right: 12px;" />
            </div>

            <div class="file-meta">
              <div class="file-info">
                <p class="file-name" :class="{
                  error: item.status === 'error',
                  'folder-entry': item.isDirectoryEntry
                }" :title="item.isDirectoryEntry ? `${item.name}/` : item.name">
                  {{ item.isDirectoryEntry ? `${item.name}/` : formatFileName(item.name) }}
                  <span v-if="item.relativePath" class="path-indicator" :title="`路径: ${item.relativePath}`">
                    ({{ truncatePath(item.relativePath) }})
                  </span>
                </p>
                <div class="file-details">
                  <span class="file-size">{{ formatSize(item.size) }}</span>
                  <a-badge v-if="item.status !== 'uploading' && !item.isDirectoryEntry" class="file-status"
                    :status="getStatusColor(item.status)" :text="getStatusText(item.status)" />
                  <span v-if="item.isDirectoryEntry" class="file-status directory-status">
                    文件夹
                  </span>
                </div>
              </div>
            </div>

            <div v-if="!item.isDirectoryEntry" class="file-progress-container">
              <div v-if="item.status === 'uploading'" class="progress-wrapper">
                <a-progress :percent="item.progress" :stroke-width="12" />
                <span class="progress-text">{{ item.progress }}%</span>
                <span class="progress-details">
                  {{ formatSize(item.uploadedSize || 0) }}/{{ formatSize(item.size) }}
                </span>
              </div>
              <div v-if="item.status !== 'uploading'" class="status-container">
                <a-icon v-if="item.status === 'success'" type="check-circle" style="color: #52c41a" />
                <span class="status-text">{{ getStatusText(item.status) }}</span>
              </div>
            </div>

            <div class="file-actions">
              <template v-if="!item.isDirectoryEntry && item.status !== 'success'">
                <a-button size="small" class="action-button" :type="item.status === 'error' ? 'danger' : 'default'"
                  @click="item.status === 'error' ? retryUpload(item) : cancelUpload(item)">
                  {{ item.status === 'error' ? '重试上传' : '取消上传' }}
                </a-button>
              </template>
            </div>
          </a-list-item>
        </template>
      </a-list>
    </div>
  </a-modal>
</template>

<script setup lang="ts">
import { ref, reactive, onUnmounted } from 'vue';
import { message } from 'ant-design-vue';
import { uploadFiles } from '@/service/api'
const props = defineProps<{
  id: string
}>()
// 配置项

interface UploadFile {
  name: string;
  size: number;
  hash: string;
  status: 'pending' | 'uploading' | 'success' | 'error';
  progress: number;
  fileId: '';
  chunks?: Blob[];
  uploadedSize?: number;
  uploadedChunks?: number[];
  error?: string;
  abortController?: AbortController;
  chunkProgress?: number[];
  relativePath?: string;
  isDirectoryEntry?: boolean;
}

const uploadList = reactive<UploadFile[]>([]);
const uploadQueue = ref<UploadFile[]>([]);
const isUploading = ref(false);
let eventSource = ref<any>(null);
const modal1Visible = defineModel<boolean>('uploadFlag', {
  default: false
});
const emit = defineEmits(['sendSuccess'])
// 拖拽状态
const isDragActive = ref(false);

// 页面关闭时断开连接
window.addEventListener('beforeunload', () => {
  eventSource.value?.close()
})

// 工具函数
const formatSize = (size: number) => {
  const units = ['B', 'KB', 'MB', 'GB'];
  let unitIndex = 0;
  while (size >= 1024 && unitIndex < units.length - 1) {
    size /= 1024;
    unitIndex++;
  }
  return `${size.toFixed(2)}${units[unitIndex]}`;
};

// 文件图标映射
const getFileIcon = (fileName: string) => {
  const ext = fileName.split('.').pop()?.toLowerCase() || '';
  const iconMap: Record<string, string> = {
    pdf: 'file-pdf',
    doc: 'file-word',
    docx: 'file-word',
    xls: 'file-excel',
    xlsx: 'file-excel',
    ppt: 'file-ppt',
    pptx: 'file-ppt',
    jpg: 'file-image',
    jpeg: 'file-image',
    png: 'file-image',
    gif: 'file-image',
    mp4: 'file-video',
    mov: 'file-video',
    avi: 'file-video',
    mp3: 'file-audio',
    wav: 'file-audio',
    zip: 'file-zip',
    rar: 'file-zip',
    txt: 'file-text',
  };
  return iconMap[ext] || 'file';
};

// 路径截断显示
const truncatePath = (path: string, maxLen = 20) => {
  return path.length > maxLen ? `...${path.slice(-maxLen)}` : path;
};

// 文件名校验
const formatFileName = (name: string) => {
  return name.length <= 30 ? name : `${name.substring(0, 26)}...${name.substring(name.length - 4)}`;
};

// 文件状态文本
const getStatusText = (status: UploadFile['status']) => ({
  pending: '等待上传',
  uploading: '上传中',
  success: '上传完成',
  error: '上传失败'
}[status]);

// 文件状态颜色
const getStatusColor = (status: UploadFile['status']) => ({
  pending: 'default',
  uploading: 'processing',
  success: 'success',
  error: 'error'
}[status]);


// 小文件直接上传
const directUpload = async (file: File, newFile: UploadFile) => {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('filename', encodeURIComponent(file.name));

  console.log();

  formData.append('path', props.id);
  newFile.status = 'uploading';
 const {error} = await uploadFiles(formData,props.id, (e: any) => {
    newFile.uploadedSize = e.loaded;
    newFile.progress = Math.round((e.loaded / e.total!) * 100);
  });
  if(!error) {
    emit('sendSuccess')
  }
};


// 添加文件到队列
const addFileToQueue = async (file: File, relativePath?: string) => {
  if (uploadList.some(f =>
    f.name === file.name &&
    f.size === file.size &&
    f.relativePath === relativePath
  )) {
    message.warning('该文件已在上传队列中');
    return false;
  }

  // 小文件处理
    const newFile = reactive<UploadFile>({
      name: file.name,
      size: file.size,
      hash: '',
      fileId: '',
      status: 'pending',
      progress: 0,
      uploadedSize: 0,
      relativePath
    });

    uploadList.push(newFile);
    await directUpload(file, newFile);
    newFile.status = 'success';
    message.success(`${file.name} 上传完成`);
};

// 文件选择处理
const handleFileSelect =async (event: Event) => {
  const input = event.target as HTMLInputElement;
  if (!input.files || input.files.length === 0) return;
  Array.from(input.files).forEach(file => {
    addFileToQueue(file);
  });
};

// 拖拽事件处理
const handleDragOver = () => {
  isDragActive.value = true;
};

const handleDragLeave = () => {
  isDragActive.value = false;
};

const handleDrop = async (event: DragEvent) => {
  isDragActive.value = false;

  const items = event.dataTransfer?.items;
  if (!items) return;

  const directoryMap: Record<string, File[]> = {};

  // 遍历拖拽项
  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    const entry = item.webkitGetAsEntry();

    if (entry) {
      // 处理文件夹
      if (entry.isDirectory) {
        await traverseDirectoryTree(entry, directoryMap);
      }
      // 处理文件
      else if (entry.isFile) {
        const file = await getFileFromEntry(entry);
        if (file) {
          // 对于拖拽的文件，relativePath为空
          addFileToQueue(file);
        }
      }
    }
  }

  // 为目录创建虚拟项
  Object.entries(directoryMap).forEach(([path, files]) => {
    const folderSize = files.reduce((sum, file) => sum + file.size, 0);

    const virtualFolder = reactive<UploadFile>({
      name: path.split('/').pop() || '未命名文件夹',
      size: folderSize,
      hash: '',
      fileId: '',
      status: 'pending',
      progress: 0,
      uploadedSize: 0,
      relativePath: path,
      isDirectoryEntry: true
    });

    uploadList.push(virtualFolder);
  });

  // 处理目录下的文件
  Object.entries(directoryMap).forEach(([path, files]) => {
    files.forEach(file => {
      addFileToQueue(file, path);
    });
  });
};

// 遍历目录树
const traverseDirectoryTree = async (dirEntry: any, directoryMap: Record<string, File[]>, path = '') => {
  return new Promise<void>((resolve) => {
    const dirReader = dirEntry.createReader();
    const currentPath = path ? `${path}/${dirEntry.name}` : dirEntry.name;

    dirReader.readEntries(async (entries: any[]) => {
      for (const entry of entries) {
        if (entry.isFile) {
          const file = await getFileFromEntry(entry);
          if (file) {
            if (!directoryMap[currentPath]) {
              directoryMap[currentPath] = [];
            }
            directoryMap[currentPath].push(file);
          }
        } else if (entry.isDirectory) {
          await traverseDirectoryTree(entry, directoryMap, currentPath);
        }
      }
      resolve();
    });
  });
};

// 从文件入口获取文件
const getFileFromEntry = (fileEntry: any): Promise<File> => {
  return new Promise((resolve) => {
    fileEntry.file((file: File) => {
      resolve(file);
    });
  });
};

// 取消上传
const cancelUpload = (file: UploadFile) => {
  file.abortController?.abort();
  file.status = 'error';
  file.error = '用户取消上传';

  const index = uploadQueue.value.findIndex(f => f.hash === file.hash);
  if (index !== -1) uploadQueue.value.splice(index, 1);

  message.warning(`已取消 ${file.name} 上传`);
};

// 重试上传
const retryUpload = (file: UploadFile) => {
  if (file.status !== 'error') return;

  file.status = 'pending';
  file.error = undefined;
  file.progress = 0;
  file.uploadedSize = 0;
  file.abortController = undefined;

  uploadQueue.value.push(file);

  if (!isUploading.value) processUploadQueue();
};

// 清理
onUnmounted(() => {
  uploadList.forEach(file => file.abortController?.abort());
});
</script>

<style scoped>
.upload-container {
  max-width: 800px;
  margin: 24px auto;
  padding: 24px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
}

.drop-zone {
  border: 2px dashed #d9d9d9;
  border-radius: 8px;
  padding: 40px 20px;
  text-align: center;
  transition: all 0.3s ease;
  cursor: pointer;
  background: white;
  margin-bottom: 24px;
}

.drag-active {
  border-color: #1890ff;
  background-color: #f0f7ff;
}

.drag-icon {
  font-size: 48px;
  color: #1890ff;
  margin-bottom: 16px;
}

.drag-text {
  font-size: 18px;
  font-weight: 500;
  color: #1a202c;
  margin-bottom: 8px;
}

.drag-hint {
  font-size: 14px;
  color: #718096;
  margin-bottom: 24px;
}

.upload-actions {
  display: flex;
  justify-content: center;
  gap: 12px;
  margin-top: 16px;
}

.action-button {
  display: flex;
  align-items: center;
  gap: 8px;
}

.path-indicator {
  color: #888;
  font-size: 12px;
  margin-left: 6px;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 100px;
  display: inline-block;
  vertical-align: bottom;
}

.folder-entry {
  font-weight: bold;
  color: #1890ff;
}

.directory-status {
  color: #1890ff;
  font-weight: 500;
}

.file-icon {
  margin-right: 12px;
  display: flex;
  align-items: center;
}

.upload-list {
  margin-top: 24px;
  background: #fff;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
  max-height: 40vh;
  overflow-y: auto;
}

.upload-item {
  display: flex;
  align-items: center;
  padding: 16px 24px;
  border-bottom: 1px solid #edf2f7;
}

.upload-item:last-child {
  border-bottom: none;
}

.upload-item:hover {
  background-color: #f7fafc;
}

.file-meta {
  display: flex;
  align-items: flex-start;
  flex: 1;
}

.file-info {
  flex: 1;
  min-width: 0;
}

.file-name {
  font-size: 14px;
  font-weight: 500;
  margin: 0 0 4px 0;
  color: #1a202c;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 360px;
}

.file-name.error {
  color: #e53e3e;
}

.file-details {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
}

.file-size {
  color: #718096;
}

.file-status {
  display: inline-flex;
  align-items: center;
}

.file-progress-container {
  display: flex;
  flex-direction: column;
  min-width: 250px;
  margin: 0 16px;
  flex: 1;
}

.progress-wrapper {
  display: flex;
  align-items: center;
  gap: 12px;
}

.status-container {
  display: flex;
  align-items: center;
  gap: 6px;
  color: #718096;
  font-size: 13px;
}

.status-text {
  line-height: 1;
}

.progress-text {
  min-width: 40px;
  text-align: right;
  font-size: 12px;
  color: #4a5568;
}

.file-actions {
  min-width: 100px;
  text-align: right;
}

@media (max-width: 768px) {
  .upload-container {
    padding: 12px;
  }

  .file-name {
    max-width: 180px;
  }

  .path-indicator {
    max-width: 80px;
  }

  .upload-item {
    flex-wrap: wrap;
  }

  .file-progress-container {
    min-width: 100%;
    margin: 8px 0 0 0;
  }

  .file-actions {
    min-width: 100%;
    text-align: left;
    margin-top: 8px;
  }

  .upload-actions {
    flex-direction: column;
    align-items: center;
  }

  .action-button {
    width: 100%;
    justify-content: center;
  }
}
</style>
