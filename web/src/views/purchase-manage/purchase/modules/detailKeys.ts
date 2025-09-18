const obj: any = {
  projectId: {
    type: 'select',
    title: '项目',
    code: 'id',
    dictList: [],
  },
  name: {
    type: 'text',
    title: '采购物品名称',
  },
  purchase_date: {
    type: 'date',
    title: '采购日期',
  },
  quantity: {
    type: 'text',
    title: '采购数量',
  },
  amount: {
    type: 'number',
    title: '采购金额',
  },
  manufacturer: {
    type: 'text',
    title: '厂家',
  },
  remarks: {
    type: 'text',
    title: '备注',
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
