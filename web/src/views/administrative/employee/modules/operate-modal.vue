<script setup lang="ts">
import { SimpleScrollbar } from '@sa/materials';
import type { Dayjs } from 'dayjs';
import { computed, nextTick, reactive, ref, watch } from 'vue';

// import UploadFile from '@/components/uploadFile/index.vue';
import { I18nMenu } from '@/constants/i18n';
import { OPERATION_TYPE } from '@/enum';
import { useAntdForm, useFormRules } from '@/hooks/common/form';
import { $t } from '@/locales';
import { createProject, updateProject } from '@/service/api';
defineOptions({
  name: 'OperateModal',
});
const start_date = ref<Dayjs>();
// 是否请求中
const loading = ref(false);

// 父组件传递的值
type Props = {
  operateType: AntDesign.TableOperateType; // 操作类型
  rowData?: Api.Project.ResourceProject | null; // 编辑数据
  companyList: Api.Company.CompanyList;
  dictList: Api.SystemManage.ResourceDict;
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
// const ent = authStore.userInfo.organization;
const model: Api.Employee.EditEmployee = reactive(createDefaultModel());
function createDefaultModel(): Api.Employee.EditEmployee {
  return {
    project_name: '',
    start_date: '',
    end_date: '',
    // company_id: ent.id,
    // company_name: ent.name,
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
  };
}

// 表单校验的 key

const rules: Record<any, App.Global.FormRule> = {
  company_id: defaultRequiredRule,
  project_id: defaultRequiredRule,
  priority: defaultRequiredRule,
  employee_name: defaultRequiredRule,
  gender: defaultRequiredRule,
  hire_date: defaultRequiredRule,
  phone: defaultRequiredRule,
  position: defaultRequiredRule,
  price: defaultRequiredRule,
  marital_status: defaultRequiredRule,
  id_number: defaultRequiredRule,
  employee_status: defaultRequiredRule,
  political_status: defaultRequiredRule,
  ethnicity: defaultRequiredRule,
};
const listObj = reactive<any>(new ListObj(props.companyList || []));
const dictList = reactive<any>(new ListObj(props.dictList));
// 初始化
async function handleInitModel() {
  Object.assign(model, createDefaultModel());
  dictList.getList(props.dictList);
  listObj.getList(props.companyList);
  if (props.operateType === OPERATION_TYPE.EDIT && props.rowData) {
    await nextTick();
    Object.assign(model, {
      ...props.rowData,
      props: props.rowData?.props || {},
    });
  }
}
const detailKeys = {
  company_name: {
    type: 'text',
    title: '公司',
    disabled: true,
  },
  project_id: {
    type: 'text',
    title: '项目',
  },
  employee_name: {
    type: 'text',
    title: '姓名',
  },
  gender: {
    type: 'select',
    typeParams: '',
    title: '性别',
  },
  phone: {
    type: 'text',
    title: '联系电话',
  },
  marital_status: {
    type: 'select',
    params: '',
    title: '婚姻状态',
  },
  ethnicity: {
    type: 'text',
    title: '民族',
  },
  id_number: {
    type: 'text',
    title: '身份证号',
  },
  hire_date: {
    type: 'text',
    title: '入职日期',
  },
  position: {
    type: 'select',
    typeParams: '',
    title: '工种',
  },
  employee_status: {
    type: 'select',
    params: '',
    title: '员工状态',
  },
  political_status: {
    type: 'select',
    params: '',
    title: '政治面貌',
  },
  bank_card: {
    type: 'text',
    title: '银行卡号',
  },
  opening_bank: {
    type: 'text',
    title: '开户行',
  },
  price: {
    type: 'number',
    title: '单价（1/天）',
  },
  recruitment_channel: {
    type: 'select',
    title: '入职渠道',
  },
  address: {
    type: 'textarea',
    title: '家庭住址',
    lg: 24,
    labelCol: { lg: 2 },
  },

  employee_category: {
    type: 'select',
    params: '',
    title: '员工类别',
  },

  photo: { type: 'text', title: '员工照片' },

  education: {
    type: 'select',
    title: '学历',
  },

  major: {
    type: 'select',
    title: '专业',
  },
  certification: {
    type: 'text',
    title: '证书',
  },

  email: {
    type: 'text',
    title: '邮箱',
  },
  work_location: {
    type: 'text',
    title: '工作地点',
  },

  health_status: {
    type: 'select',
    params: '',
    title: '健康状态',
  },
  introduction: {
    type: 'text',
    title: '语言能力',
  },
  emergency_contact_name: {
    type: 'text',
    title: '紧急联系人姓名',
  },
  emergency_contact_phone: {
    type: 'text',
    title: '紧急联系人电话',
  },

  probation_end_date: {
    type: 'text',
    title: '试用结束日期',
  },
  contract_start_date: {
    type: 'text',
    title: '合同开始日期',
  },
  contract_end_date: {
    type: 'text',
    title: '合同结束日期',
  },

  social_security_number: {
    type: 'text',
    title: '社保号',
  },
  social_security_base: {
    type: 'text',
    title: '社保缴纳基数',
  },
  provident_fund_base: {
    type: 'text',
    title: '公积金基数',
  },
  recommender_name: {
    type: 'text',
    title: '推荐人名称',
  },
  recommender_contact: {
    type: 'text',
    title: '推荐人联系方式',
  },
  employee_number: {
    type: 'text',
    title: '推荐人联系方式',
  },

  graduate_school: {
    type: 'text',
    title: '毕业院校',
  },
  graduate_date: {
    type: 'text',
    title: '毕业时间',
  },
  // resignation_reason: {
  //   type: 'text',
  //   title: '离职原因',
  // },
  // resignation_date: {
  //   type: 'text',
  //   title: '离职日期',
  // },
};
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
      ...model,
    };
    await (isAdd ? createProject : updateProject)(params)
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
    wrap-class-name="custom-modal-wrap"
    :title="modalTitle"
    width="80%"
    :confirm-loading="loading"
    @cancel="closeModal"
    @ok="handleSubmit"
  >
    <div>
      <SimpleScrollbar class="sroll-wrapper">
        <AForm ref="formRef" :model="model" :rules="rules" positono="left" label-wrap class="pr-20px">
          <ARow>
            <ACol v-for="(val, key) in detailKeys" :key="key" :lg="val.lg || 12" :xs="val.xs || 24">
              <!-- 下拉 -->
              <AFormItem v-if="val.type == 'select'" :label="val.title" :name="key">
                <ASelect
                  v-model:value="model[key]"
                  show-search
                  placeholder="搜索"
                  :options="listObj.dictTypeList"
                  :field-names="{ label: val.labelStr || 'name', value: val.idStr || 'id' }"
                  :filter-option="listObj.filterOption"
                  @focus="listObj.handleFocus"
                  @blur="listObj.handleBlur"
                  @change="listObj.typeChange"
                ></ASelect>
              </AFormItem>
              <AFormItem v-if="val.type == 'text'" :label="val.title" :name="key">
                <AInput v-model:value="model[key]" placeholder="请输入" :disabled="val.disabled" />
              </AFormItem>
              <AFormItem v-if="val.type == 'textarea'" :label="val.title" :name="key">
                <ATextarea
                  v-model:value="model[key]"
                  placeholder="请输入"
                  :auto-size="{ minRows: val.minRows || 2, maxRows: val.minRows || 5 }"
                />
              </AFormItem>
              <AFormItem v-if="val.type == 'number'" :label="val.title" :name="key">
                <AInput v-model:value="model[key]" placeholder="请输入" />
              </AFormItem>
            </ACol>
          </ARow>
        </AForm>
      </SimpleScrollbar>
    </div>
  </AModal>
</template>

<style scoped>
:deep(.ant-form-item-label) {
  padding-left: 12px;
  width: 140px;
}
.sroll-wrapper {
  height: calc(70vh);
}
</style>
