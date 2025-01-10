<script setup lang="ts">
import { SimpleScrollbar } from '@sa/materials';
import type { Dayjs } from 'dayjs';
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
const start_date = ref<Dayjs>();
// 是否请求中
const loading = ref(false);

// 父组件传递的值
type Props = {
  operateType: AntDesign.TableOperateType; // 操作类型
  rowData?: Api.Company.ResourceCompany | null; // 编辑数据
  companyList: Api.Company.CompanyList;
};
const props = defineProps<Props>();

// 搜索弹窗定义
class ListObj {
  searchDictType: string | undefined;
  dictTypeList: any;
  list: any;
  constructor(list: any) {
    this.getList(list);
  }
  getList(list: any) {
    this.list = list || [];
    this.dictTypeList = list || [];
  }
  searchVal() {
    this.dictTypeList = this.list.filter((ele: any) => ele.name.includes(this.searchDictType));
  }
  handleBlur() {
    console.log(this);
  }
  handleFocus() {
    console.log(this);
  }
  filterOption(input: string, option: any) {
    console.log(this);
    console.log(option);

    return option.name.includes(input);
  }
}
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

const model: Api.Project.EditProject = reactive(createDefaultModel());
function createDefaultModel(): Api.Project.EditProject {
  return {
    id: '',
    project_name: '',
    start_date: '',
    end_date: '',
    company_id: '',
    company_name: '',
    project_status: '',
    leader_id: '',
    project_description: '',
    priority: '',
    budget: 0,
    actual_cost: 0,
    progress: '',
    customer: '',
    contract_id: '',
    remarks: '',
    createdAt: '',
    updatedAt: '',
    company: {
      company_name: '',
    },
  };
}

// 表单校验的 key
type RuleKey = Extract<keyof Api.SystemManage.SaveMenuManage, 'company_name' | 'company_address' | 'contact_number'>;

const rules: Record<RuleKey, App.Global.FormRule> = {
  company_name: defaultRequiredRule,
  company_address: defaultRequiredRule,
  contact_number: defaultRequiredRule,
};
const listObj = reactive<any>(new ListObj(props.companyList || []));
// 初始化
async function handleInitModel() {
  Object.assign(model, createDefaultModel());
  console.log('-------------', props.companyList);

  listObj.getList(props.companyList);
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
    <div>
      <SimpleScrollbar>
        <AForm
          ref="formRef"
          :model="model"
          :rules="rules"
          :label-col="{ lg: 4, xs: 4 }"
          label-align="left"
          label-wrap
          class="pr-20px"
        >
          <ARow>
            <ACol :lg="12" :xs="24">
              <!-- 下拉 -->
              <AFormItem label="公司名称" name="company_id">
                <ASelect
                  v-model:value="model.leader_id"
                  show-search
                  placeholder="搜索"
                  :options="listObj.dictTypeList"
                  :field-names="{ label: 'company_name', value: 'id' }"
                  :filter-option="listObj.filterOption"
                  @focus="listObj.handleFocus"
                  @blur="listObj.handleBlur"
                  @change="listObj.typeChange"
                ></ASelect>
              </AFormItem>
            </ACol>
            <ACol :lg="12" :xs="24">
              <AFormItem label="项目名称" name="project_name">
                <AInput v-model:value="model.project_name" placeholder="请输入" />
              </AFormItem>
            </ACol>
            <ACol :lg="12" :xs="24">
              <AFormItem label="项目开始日期" name="start_date">
                <ADatePicker v-model:value="model.start_date" class="w-100%" />
              </AFormItem>
            </ACol>
            <ACol :lg="12" :xs="24">
              <AFormItem label="项目结束日期" name="end_date">
                <ADatePicker v-model:value="model.end_date" class="w-100%" />
              </AFormItem>
            </ACol>
            <ACol :lg="12" :xs="24">
              <AFormItem label="项目负责人" name="leader_id">
                <ASelect
                  v-model:value="model.leader_id"
                  show-search
                  placeholder="搜索"
                  :options="listObj.dictTypeList"
                  :field-names="{ label: 'name', value: 'code' }"
                  :filter-option="listObj.filterOption"
                  @focus="listObj.handleFocus"
                  @blur="listObj.handleBlur"
                  @change="listObj.typeChange"
                ></ASelect>
              </AFormItem>
            </ACol>
            <ACol :lg="12" :xs="24">
              <AFormItem label="优先级" name="priority">
                <ASelect
                  v-model:value="model.leader_id"
                  show-search
                  placeholder="搜索"
                  :options="listObj.dictTypeList"
                  :field-names="{ label: 'name', value: 'code' }"
                  :filter-option="listObj.filterOption"
                  @focus="listObj.handleFocus"
                  @blur="listObj.handleBlur"
                  @change="listObj.typeChange"
                ></ASelect>
              </AFormItem>
            </ACol>
            <!--
 <ACol :lg="12" :xs="24">
              <AFormItem label="优先级" name="progress">
                <AInput v-model:value="model.company_name" placeholder="请输入" />
              </AFormItem>
            </ACol>
-->
            <ACol :lg="12" :xs="24">
              <AFormItem label="项目介绍" name="project_description">
                <ATextarea v-model:value="value2" placeholder="请输入" :auto-size="{ minRows: 2, maxRows: 5 }" />
              </AFormItem>
            </ACol>
            <ACol :lg="12" :xs="24">
              <AFormItem label="备注" name="project_description">
                <ATextarea v-model:value="value2" placeholder="请输入" :auto-size="{ minRows: 2, maxRows: 5 }" />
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

<style scoped>
:deep(.ant-form-item-label) {
  padding-left: 12px;
}
</style>
