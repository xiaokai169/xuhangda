<script setup lang="ts">
import { SimpleScrollbar } from '@sa/materials';
import { computed, nextTick, reactive, ref, watch } from 'vue';

// import UploadFile from '@/components/uploadFile/index.vue';
import { I18nMenu } from '@/constants/i18n';
import { OPERATION_TYPE } from '@/enum';
import { useAntdForm, useFormRules } from '@/hooks/common/form';
import { $t } from '@/locales';
import { createCompany, updateCompany } from '@/service/api';
defineOptions({
  name: 'OperateModal',
});

// 是否请求中
const loading = ref(false);

// 父组件传递的值
type Props = {
  operateType: AntDesign.TableOperateType; // 操作类型
  rowData?: Api.Company.ResourceCompany | null; // 编辑数据
};
const props = defineProps<Props>();

// 父组件自定义事件
interface Emits {
  (e: 'submitted'): void;
}
const emit = defineEmits<Emits>();

// 抽屉显示状态
const visible = defineModel<boolean>('visible', {
  default: false,
});

const { formRef, validate, resetFields } = useAntdForm();
const { defaultRequiredRule } = useFormRules();

// 抽屉标题
const modalTitle = computed(() => I18nMenu(`${props.operateType}Menu`));

const model: Api.Company.EditCompany = reactive(createDefaultModel());

function createDefaultModel(): Api.Company.EditCompany {
  return {
    id: '',
    company_name: '',
    company_address: '',
    contact_number: '',
  };
}

// 表单校验的 key
type RuleKey = Extract<keyof Api.SystemManage.SaveMenuManage, 'company_name' | 'company_address' | 'contact_number'>;

const rules: Record<RuleKey, App.Global.FormRule> = {
  company_name: defaultRequiredRule,
  company_address: defaultRequiredRule,
  contact_number: defaultRequiredRule,
};

// 初始化
async function handleInitModel() {
  Object.assign(model, createDefaultModel());

  if (props.operateType === OPERATION_TYPE.EDIT && props.rowData) {
    await nextTick();
    Object.assign(model, {
      ...props.rowData,
      props: props.rowData?.props || {},
    });
  }
}

// 关闭弹窗
const closeModal = () => {
  visible.value = false;
};

// 提交数据
async function handleSubmit() {
  await validate().then(async () => {
    loading.value = true;
    // 判断是否新增
    const isAdd = props.operateType === OPERATION_TYPE.ADD;
    // 获取参数
    const params = {
      id: model.id || undefined,
      company_name: model.company_name,
      company_address: model.company_address,
      contact_number: model.contact_number,
    };
    await (isAdd ? createCompany : updateCompany)(params)
      .then(res => {
        if (res.data) {
          window.$message?.success($t(`common.${props.operateType}Success`));
          closeModal();
          emit('submitted');
        }
      })
      .finally(() => {
        loading.value = false;
      });
  });
}
// const sendFn = (file: any) => {
//   const strs = file.map(ele => ele.path);
//   console.log(strs);
//   model.file_path = file;
// };
watch(visible, () => {
  if (visible.value) {
    handleInitModel();
    resetFields();
  }
});

watch(
  () => model.company_name,
  () => {
    if (props.operateType === OPERATION_TYPE.ADD) {
    }
  },
);
</script>

<template>
  <AModal
    v-model:open="visible"
    :title="modalTitle"
    width="80%"
    :confirm-loading="loading"
    @cancel="closeModal"
    @ok="handleSubmit"
  >
    <div class="h-480px">
      <SimpleScrollbar>
        <AForm ref="formRef" :model="model" :rules="rules" :label-col="{ lg: 8, xs: 4 }" label-wrap class="pr-20px">
          <ARow>
            <ACol :lg="12" :xs="24">
              <AFormItem label="公司名称" name="company_name">
                <AInput v-model:value="model.company_name" placeholder="请输入" />
              </AFormItem>
            </ACol>
            <ACol :lg="12" :xs="24">
              <AFormItem label="联系方式" name="contact_number">
                <AInput v-model:value="model.contact_number" placeholder="请输入" />
              </AFormItem>
            </ACol>
            <ACol :lg="12" :xs="24">
              <AFormItem label="公司地址" name="company_address">
                <ATextarea
                  v-model:value="model.company_address"
                  placeholder="请输入"
                  :auto-size="{ minRows: 2, maxRows: 5 }"
                />
              </AFormItem>
            </ACol>
          </ARow>
          <!--
 <ACol :lg="12" :xs="24">
            <AFormItem label="附件" tooltip="营业执照 电子合同">
              <UploadFile @send-fn="sendFn"></UploadFile>
            </AFormItem>
          </ACol>
-->
        </AForm>
      </SimpleScrollbar>
    </div>
  </AModal>
</template>
