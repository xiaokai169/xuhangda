<script setup lang="tsx">
import { SimpleScrollbar } from '@sa/materials';
import { Button, Popconfirm, Tag } from 'ant-design-vue';
import type { Dayjs } from 'dayjs';
import dayjs from 'dayjs';
import { eq } from 'lodash-es';
import { computed, nextTick, reactive, ref, watch } from 'vue';

import SvgIcon from '@/components/custom/svg-icon.vue';
// import UploadFile from '@/components/uploadFile/index.vue';
import { I18nMenu } from '@/constants/i18n';
import { OPERATION_TYPE } from '@/enum';
import { useAntdForm, useFormRules } from '@/hooks/common/form';
import { $t } from '@/locales';
import { createProject, getProjectDetail, updateProject } from '@/service/api';

import detailKeys from './detailKeys';
import EmployeeModal from './employee-modal/index.vue';
defineOptions({
  name: 'OperateModal',
});

// 父组件传递的值
type Props = {
  operateType: AntDesign.TableOperateType; // 操作类型
  rowData?: Api.Project.ResourceProject | null; // 编辑数据
  orgList: any;
  dictList: Api.SystemManage.ResourceDict;
};
const props = defineProps<Props>();
// 父组件自定义事件
interface Emits {
  (e: 'submitted'): void;
}
const emit = defineEmits<Emits>();
// 是否请求中 --标记
const loading = ref(false);
// ----------------基本信息
// 抽屉显示状态
const visible = defineModel<boolean>('visible', {
  default: false,
});
const { formRef, validate, resetFields } = useAntdForm();
const { defaultRequiredRule } = useFormRules();
// 标题
const modalTitle = computed(() => I18nMenu(`${props.operateType}Menu`));
// 模态框中的基本数据
const model: any = reactive(createDefaultModel());
// 创建基本数据所需要的字段
function createDefaultModel(): Api.Project.EditProject {
  return {
    id: '',
    project_name: '',
    start_date: '',
    end_date: '',
    org_id: '',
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
type RuleKey = Extract<keyof Api.SystemManage.SaveMenuManage, 'org_id' | 'company_address' | 'contact_number'>;
const rules: Record<RuleKey, App.Global.FormRule> = {
  org_id: defaultRequiredRule,
  project_name: defaultRequiredRule,
  priority: defaultRequiredRule,
};
const selectList = ref<any>([]);
// 初始化
async function handleInitModel() {
  Object.assign(model, createDefaultModel());
  if (props.operateType === OPERATION_TYPE.EDIT && props.rowData) {
    selectList.value = [];
    const project_id: string = props?.rowData?.id;
    const res: any = await getProjectDetail(project_id);
    if (res.data.projectToEmployee.length) {
      selectList.value = res.data.projectToEmployee.map((ele: { emloyees: any }) => {
        return {
          ...ele.emloyees,
        };
      });
    }

    const org_id = res?.data?.organization?.id;
    Object.assign(model, {
      ...res.data,
      org_id,
    });
    if (model.start_date) {
      model.start_date = dayjs(model.start_date, 'YYYY-MM-DD');
    }
    if (model.end_date) {
      model.end_date = dayjs(model.end_date, 'YYYY-MM-DD');
    }
  }
}

// 关闭弹窗
const closeModal = () => {
  visible.value = false;
};
// ----------------基本信息 结束

// 公司选择
// 日期变化事件
const changeFn = (key: any, data: any) => {
  // 如果  开始日期和结束日期都有值
  if (data.start_date && data.end_date) {
    // 则计算项目进度
    console.log(1);
  }
};

// 提交数据
async function handleSubmit() {
  await validate().then(async () => {
    loading.value = true;
    // 判断是否新增
    const isAdd = props.operateType === OPERATION_TYPE.ADD;
    const params = { ...model };
    params.start_date = dayjs(model.start_date).format('YYYY-MM-DD');
    params.end_date = dayjs(model.end_date).format('YYYY-MM-DD');
    // 获取参数
    await (isAdd ? createProject : updateProject)(params)
      .then(res => {
        console.log(res);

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
// 人员进场按钮
const employeeVisible = ref<any>(false);
const handleAdd = () => {
  employeeVisible.value = true;
};

// const getPriceTotal = (arr: any) => {
//   let num: any = 0;
//   arr.forEach((ele: any) => {
//     num += Number(ele.price || 0);
//   });
//   num.toFixed(2);
//   return num;
// };
// const employeePrice = ref<Number>();
// const employeePriceTotal = ref<Number>();
const submitted = (list: any) => {
  selectList.value = list;
  // employeePrice.value = getPriceTotal(selectList.value);
  // employeePriceTotal.value = employeePrice.value * 4;
  model.employeeList = selectList.value;
};
const columns: any = [
  {
    key: 'name',
    dataIndex: 'name',
    title: '姓名',
    align: 'center',
  },
  {
    key: 'gender',
    dataIndex: 'gender',
    title: '性别',
    align: 'center',
    customRender: ({ text }) => (
      <Tag bordered={false} color={eq(text, '1') ? 'processing' : 'magenta'}>
        <SvgIcon icon={eq(text, '1') ? 'ri:men-line' : 'ri:women-line'} class="inline-block text-lg" />
      </Tag>
    ),
  },
  {
    key: 'phone',
    dataIndex: 'phone',
    title: '手机号',
    align: 'center',
  },
  {
    key: 'price',
    dataIndex: 'price',
    title: '天工资',
    align: 'center',
  },
  {
    key: 'position_code_dict',
    dataIndex: 'position_code_dict',
    title: '工种',
    align: 'center',
    customRender: (obj: { record: { position_code_dict: { name: any } } }) => {
      return obj.record?.position_code_dict?.name;
    },
  },
  {
    key: 'operate',
    title: '操作',
    align: 'center',
    width: 130,
    fixed: 'right',
    customRender: ({ record }) => (
      <div class="flex-center gap-8px">
        {/* <Button type="primary" ghost size="small" onClick={() => goTo(record)}>
          考勤
        </Button> */}
        <Popconfirm title="是否删除？" onConfirm={() => handleDelete(record.id)}>
          <Button danger size="small">
            删除
          </Button>
        </Popconfirm>
      </div>
    ),
  },
];
const goTo = () => {
  console.log(1);
};
watch(visible, () => {
  if (visible.value) {
    handleInitModel();
    resetFields();
    selectList.value = []
  }
});

function handleDelete(id: any): void {
  selectList.value = selectList.value.filter((ele: { id: any }) => ele.id != id);
  throw new Error('Function not implemented.');
}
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
    <SimpleScrollbar class="sroll-wrapper">
      <AForm ref="formRef" :model="model" :rules="rules" positono="left" label-wrap class="pr-20px">
        <ARow>
          <ACol v-for="(val, key) in detailKeys" :key="key" :lg="val.lg || 12" :xs="val.xs || 24">
            <!-- 下拉 -->
            <AFormItem v-if="val.type == 'selectTree'" :label="val.title" :name="key">
              <ATreeSelect
                v-model:value="model[key]"
                show-search
                :dropdown-style="{ maxHeight: '400px', overflow: 'auto' }"
                placeholder="请选择"
                allow-clear
                tree-default-expand-all
                :tree-data="orgList || []"
                tree-node-filter-prop="name"
                :field-names="{ label: 'name', value: 'id' }"
                class="w-[100%]"
              ></ATreeSelect>
            </AFormItem>
            <AFormItem v-if="val.type == 'select'" :label="val.title" :name="key">
              <DictSelect
                v-model:value="model[key]"
                :code="val.code || ''"
                :disable="val.disable"
                :list-data="val.dictList || []"
              />
            </AFormItem>
            <AFormItem v-if="val.type == 'date'" :label="val.title" :name="key">
              <ADatePicker v-model:value="model[key]" class="w-100%" @change="changeFn(key, model)" />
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
            <AFormItem v-if="val.type == 'percentage'" :label="val.title" :name="key">
              <AProgress :percent="model[key]" />
            </AFormItem>
            <AFormItem v-if="val.type == 'button'" :label="val.title" :name="key">
              <AButton type="primary" ghost class="editable-add-btn m-r-12px" @click="handleAdd">
                {{ val.btnTitle }}
              </AButton>
              <!-- <ATooltip title=""> -->
              <!-- <Tag color="green">人员成本：{{ employeePrice }}元/天</Tag> -->
              <!-- </ATooltip> -->
            </AFormItem>
          </ACol>
        </ARow>
      </AForm>
    </SimpleScrollbar>
    <EmployeeModal v-model:value="employeeVisible" @submitted="submitted" />
    <ATable
      ref="tableRef"
      :columns="columns"
      :data-source="selectList"
      :scroll="{ y: 200 }"
      size="small"
      row-key="id"
      :pagination="false"
      class="h-full"
    />
  </AModal>
</template>

<style scoped>
:deep(.ant-form-item-label) {
  padding-left: 12px;
  width: 120px;
}

.sroll-wrapper {
  max-height: 70vh;
}
</style>
