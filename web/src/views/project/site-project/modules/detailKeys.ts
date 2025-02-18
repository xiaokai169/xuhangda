const obj: any = {
  org_id: {
    type: 'selectTree',
    title: '公司',
    disabled: true,
  },
  project_name: {
    type: 'text',
    title: '项目名称',
  },
  start_date: {
    type: 'date',
    title: '开始日期',
  },
  end_date: {
    type: 'date',
    title: '结束日期',
  },
  // leader_id: {
  //   type: 'select',
  //   code: 'MZ',
  //   title: '负责人',
  // },
  // project_employee: {
  //   type: 'select',
  //   title: '施工员',
  // },
  project_description: {
    type: 'text',
    title: '项目介绍',
  },
  priority: {
    type: 'select',
    code: 'XMYXJ',
    title: '项目优先级',
  },
  budget: {
    type: 'text',
    code: 'GZ',
    title: '项目预算',
  },
  actual_cost: {
    type: 'text',
    code: 'YGZT',
    title: '实际成本',
  },
  // progress: {
  //   type: 'percentage',
  //   code: 'ZZMM',
  //   title: '项目进度',
  // },
  remarks: {
    type: 'text',
    title: '备注',
  },
  employee: {
    lg: 24,
    type: 'button',
    title: '施工人员',
    btnTitle: '添加人员',
  },
};
export default obj;
