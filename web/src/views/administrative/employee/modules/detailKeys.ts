const obj: any = {
  org_id: {
    type: 'selectTree',
    title: '公司',
    disabled: true,
  },
  // project_id: {
  //   type: 'text',
  //   title: '项目',
  // },
  employee_name: {
    type: 'text',
    title: '姓名',
  },
  gender: {
    type: 'select',
    dictList: [
      { code: '1', name: '男' },
      { code: '2', name: '女' },
    ],
    title: '性别',
  },
  phone: {
    type: 'text',
    title: '联系电话',
  },
  marital_status: {
    type: 'select',
    code: 'HYZT',
    title: '婚姻状态',
  },
  ethnicity: {
    type: 'select',
    code: 'MZ',
    title: '民族',
  },
  id_number: {
    type: 'text',
    title: '身份证号',
  },
  hire_date: {
    type: 'date',
    title: '入职日期',
  },
  position_code: {
    type: 'select',
    code: 'GZ',
    title: '工种',
  },
  employee_status: {
    type: 'select',
    code: 'YGZT',
    title: '员工状态',
  },
  political_status: {
    type: 'select',
    code: 'ZZMM',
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
  employee_category: {
    type: 'select',
    code: 'YGLB',
    title: '员工类别',
  },
  recruitment_channel: {
    type: 'select',
    code: 'RZQD',
    title: '入职渠道',
  },
  address: {
    type: 'textarea',
    title: '家庭住址',
    lg: 24,
    labelCol: { lg: 2 },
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
export default obj;
