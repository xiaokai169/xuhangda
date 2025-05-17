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
  name: {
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

  idNumber: {
    type: 'text',
    title: '身份证号',
  },
  age: {
    type: 'number',
    title: '年龄',
    min: 18,
    max: 65,
  },
  archive_number: {
    type: 'text',
    title: '档案编号',
  },
  price: {
    type: 'number',
    title: '单价',
    desc: '天工资',
    min: 0,
    max: 10000,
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

  employee_category: {
    type: 'select',
    code: 'YGLB',
    title: '员工类别',
  },

  assessmentScore: {
    type: 'number',
    title: '考核成绩',
    min: 0,
    max: 100,
  },
  address: {
    type: 'textarea',
    title: '家庭住址',
    lg: 24,
    labelCol: { lg: 2 },
  },
  bank_card: {
    type: 'text',
    title: '银行卡号',
  },
  opening_bank: {
    type: 'text',
    title: '开户行地址',
  },
  contract_code: {
    type: 'text',
    title: '劳动合同编号',
  },
  entryDate: {
    type: 'date',
    title: '进场时间',
  },
  exitDate: {
    type: 'date',
    title: '退场时间',
  },
  remarks: {
    type: 'textarea',
    title: '备注',
    lg: 24,
    labelCol: { lg: 2 },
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
