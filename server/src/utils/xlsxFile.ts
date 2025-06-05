import * as ExcelJS from 'exceljs';
import dayjs from 'dayjs';
import * as fs from 'fs';

interface Data {
  [key: string]: string;
}

interface Param {
  title: string;
  subTitle: string;
  company: string;
  fen: string;
  filePath?: string;
  tableDate?: string;
  data: Data[];
}

// 创建辅助函数：字母列转数字
const colLetterToNumber = (letters: string) =>
  letters.split('').reduce((num, letter) =>
    num * 26 + parseInt(letter, 36) - 9, 0);

// 主设置方法
function setRangeBorder(
  worksheet: ExcelJS.Worksheet,
  range: string,  // 格式如 "A3:AH10"
  borderType: ExcelJS.BorderStyle = 'thin',
) {
  // 解析区域范围
  const [startCell, endCell] = range.split(':');

  // 获取起始行列号
  const startCol = colLetterToNumber(startCell.replace(/\d+/g, ''));
  const startRow = parseInt(startCell.match(/\d+/)[0]);

  // 获取结束行列号
  const endCol = colLetterToNumber(endCell.replace(/\d+/g, ''));
  const endRow = parseInt(endCell.match(/\d+/)[0]);

  // 遍历所有单元格
  for (let row = startRow; row <= endRow; row++) {
    for (let col = startCol; col <= endCol; col++) {
      const cell = worksheet.getCell(row, col);

      // 设置四周边框（保留原有样式）
      cell.border = {
        ...cell.border,  // 保留可能存在的其他边框设置
        top: { style: borderType },
        left: { style: borderType },
        bottom: { style: borderType },
        right: { style: borderType },
      };
    }
  }
}

const checkDirAndCreate = (filePath: string): void => {
  const pathArr = filePath.split('/');
  let checkPath = '.';
  let item: string;
  for (item of pathArr) {
    checkPath += `/${item}`;
    if (!fs.existsSync(checkPath)) {
      fs.mkdirSync(checkPath);
    }
  }
};

async function attendanceRecord(param: Param) {
  const workbook = new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet('考勤表');
// /* 定义列结构 */
  worksheet.columns = [
    { header: '编号', key: 'id', width: 6 },
    { header: '姓名', key: 'name', width: 10 },
    { header: '身份证编码', key: 'idNumber', width: 20 },
    { header: '联系方式', key: 'contact', width: 13 },
    { header: '工种', key: 'type', width: 8 },
    ...Array.from({ length: 31 }, (_, i) => ({
      header: `${i + 1}`,
      key: `day${i + 1}`,
      width: 4,
    })),
    { header: '出勤天数', key: 'total', width: 12 },
    { header: '确认人', key: 'confirmer', width: 8 },
    { header: '备注', key: 'remaks', width: 20 },
  ];
  /* 合并标题单元格 */
  // 主标题
  worksheet.mergeCells('A1:AM1');
  const mainTitleCell = worksheet.getCell('A1');
  mainTitleCell.value = param.title;

  // 二级标题
  worksheet.mergeCells('A2:AM2');
  const subTitleCell = worksheet.getCell('A2');
  subTitleCell.value = param.subTitle || '';

  // 三级标题
  worksheet.mergeCells('A3:Y3');
  worksheet.mergeCells('Z3:AM3');
  const c1 = worksheet.getCell('A3');
  const c2 = worksheet.getCell('Z3');
  c1.value = param.company || '';
  c1.font = { bold: true, size: 12 };
  c2.value = param.fen || '';
  c2.font = { bold: true, size: 12 };
  /* 设置全局样式 */
  const headerStyle = {
    font: { bold: true, size: 12 },
    alignment: { vertical: 'middle', horizontal: 'center' },

  };
  const currentRow = worksheet.getRow(1);
  currentRow.height = 40;
  // 应用标题样式
  [mainTitleCell, subTitleCell].forEach(cell => {
    cell.font = { bold: true, size: 12 };
    cell.alignment = { vertical: 'middle', horizontal: 'center' };
  });


  worksheet.mergeCells('A4:F4');
  worksheet.mergeCells('Z4:AB4');
  worksheet.mergeCells('AF4:AM4');
  const c4 = worksheet.getCell('A4');
  const c4_1 = worksheet.getCell('Z4');
  const c4_2 = worksheet.getCell('AF4');
  c4.value = `制表时间：${param.tableDate ? dayjs(param.tableDate).format('YYYY-MM-DD') : dayjs().format('YYYY-MM-DD')}`;
  c4.font = { bold: true, size: 12 };
  c4_1.value = '单位：天';
  c4_1.font = { bold: true, size: 12 };
  c4_2.value = '注：总勤1';
  c4_2.font = { bold: true, size: 12 };

  /* 添加表头样式 */
  const headerRow = worksheet.getRow(5);
  headerRow.values = [
    '编号', '姓名', '身份证编码', '联系方式', '工种',
    ...Array.from({ length: 31 }, (_, i) => i + 1),
    '出勤天数', '确认人', '备注',
  ];
  headerRow.eachCell(cell => Object.assign(cell, headerStyle));
  /* 添加示例数据（实际应从数据库获取） */
  const sampleData = param.data;
  // 处理数据行
  sampleData.forEach(rowData => {
    const row = worksheet.addRow({
      ...rowData,
      total: Object.keys(rowData)
        .filter(key => key.startsWith('day'))
        .reduce((sum, key) => sum + Number(rowData[key]), 0),
    });

    // 设置数据行样式
    row.eachCell(cell => {
      cell.alignment = { vertical: 'middle', horizontal: 'center' };
      // @ts-ignore
      cell.border = headerStyle.border;
    });
  });
  const firstRow = worksheet.getRow(1);

  // 设置第一行所有单元格的字体大小
  firstRow.eachCell({ includeEmpty: true }, function(cell) {
    cell.font = {
      ...cell.font,
      size: 18,
    };
  });
  /* 添加合计行 */
  // @ts-ignore
  const totalRow = worksheet.addRow([
    '当日出勤人次合计（人/天）', '', '', '', '',
    ...Array.from({ length: 31 }, (_, dayIndex) =>
      sampleData.reduce((sum, row) => sum + Number((row[`day${dayIndex + 1}`] || 0)), 0),
    ),
  ]);
  worksheet.mergeCells(`A${totalRow.number}:E${totalRow.number}`);

  totalRow.font = { bold: true };
  totalRow.eachCell(cell => cell.alignment = { vertical: 'middle', horizontal: 'center' });


  const footerRow2 = worksheet.addRow([]);
  worksheet.mergeCells(`A${footerRow2.number}:AH${footerRow2.number}`);
  footerRow2.getCell(1).value = '单位（盖章）：                         工区负责人审核：                         日期：';
  setRangeBorder(worksheet, `A1:AM${sampleData.length + 7}`);
  const buffer: any = await workbook.xlsx.writeBuffer();
  return buffer;
}

function setStyleHerder(arr, w) {
  arr.forEach(cell => {
    w.mergeCells(cell.cells);
    const title = w.getCell(cell.code);
    title.value = cell.str;
    if (cell.font) {
      title.font = cell.font;
    }
    if (cell.alignment) {
      title.alignment = cell.alignment;
    }
  });
}

async function salaryRecord(salaries, params: {
  date: string,
  title?: string,
  contractName?: string;
  orgName?: string;
  tabDate?: string;
  subName?: string
}) {
  try {
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('工资表');
// /* 定义列结构 */
    worksheet.columns = [
      { header: '编号', key: 'index', width: 6 },
      { header: '姓名', key: 'name', width: 10 },
      { header: '身份证编码', key: 'idNumber', width: 30 },
      { header: '联系方式', key: 'phone', width: 20 },
      { header: '工种', key: 'positionName', width: 12 },
      { header: '进场日期', key: 'entryDate', width: 12 },
      { header: '退厂日期', key: 'exitDate', width: 12 },
      { header: '应发工资', key: 'shouldPay', width: 10 },
      // { header: '扣款项目', key: 'type', width: 8 },
      { header: '代扣', key: 'withhold', width: 10 },
      { header: '代缴', key: 'paymentOnBehalf', width: 10 },
      { header: '借支', key: 'obtain', width: 10 },
      { header: '实发工资', key: 'actualPay', width: 10 },
      { header: '银行卡号', key: 'bank_card', width: 25 },
      { header: '劳务合同编码', key: 'contract_code', width: 20 },
      { header: '确认人', key: 'type', width: 12 },
    ];
    setStyleHerder([
      // 主标题
      {
        cells: 'A1:O1',
        code: 'A1',
        str: `${params.title || '陕西镇安抽水蓄能电站农民工工资支付申请表'}${dayjs(params.date).format('YYYY年MM月')}`,
        font: { bold: true, size: 16 },
        alignment: { vertical: 'middle', horizontal: 'center' },
      },
      // 二级标题
      {
        cells: 'A2:O2',
        code: 'A2',
        str: `支付周期：${dayjs(params.date).startOf('day').format('YYYY年MM月DD日')} - ${dayjs(params.date).endOf('day').format('YYYY年MM月DD日')}`,
        font: { bold: true, size: 12 },
        alignment: { vertical: 'middle', horizontal: 'center' },
      },
      // 三级标题
      {
        cells: 'A3:F3',
        code: 'A3',
        str: `合同名称：${params.contractName || '陕西镇安抽水蓄能电站土建及金属安装工程'}`,
        font: { bold: true, size: 12 },
      },
      { cells: 'M3:O3', code: 'M3', str: `建设单位：陕西镇安抽水蓄能有限公司`, font: { bold: true, size: 12 } },
      {
        cells: 'A4:F4',
        code: 'A4',
        str: `施工单位：${params.orgName || '中国水利水电第三工程局有限公司陕西镇安抽水蓄能电站C1标项目部'}`,
        font: { bold: true, size: 12 },
      },
      {
        cells: 'M4:O4',
        code: 'M4',
        str: `分包部位：${params.subName || '库周排水廊道、二区面板'}`,
        font: { bold: true, size: 12 },
      },
      {
        cells: 'A5:F5',
        code: 'A5',
        str: `制表时间：${params.tabDate ? dayjs(params.tabDate).format('YYYY年MM月DD日') : dayjs().format('YYYY年MM月DD日')}`,
        font: { bold: true, size: 11 },
      },
      { cells: 'M5:O5', code: 'M5', str: `单位：元`, font: { bold: true, size: 11 } },
    ], worksheet);
    let arr = [{ code: 'A', str: '编号' }, { code: 'B', str: '姓名' }, { code: 'C', str: '身份证编码' }, {
      code: 'D',
      str: '联系方式',
    }, { code: 'E', str: '工种' }, { code: 'F', str: '进场日期' }, { code: 'G', str: '退厂日期' }, {
      code: 'H',
      str: '应发工资',
    }, { code: 'L', str: '实发工资' }, { code: 'M', str: '银行卡号' }, { code: 'N', str: '劳务合同编号' }, {
      code: 'O',
      str: '确认人',
    }];
    // [
    // '编号', '姓名', '身份证编码', '联系方式', '工种',
    //   '进场日期', '退厂日期','应发工资','扣款项目','', '','实发工资','银行卡号','劳务合同编号','确认人'
    // ]
    arr.forEach(cell => {
      worksheet.mergeCells(`${cell.code}6:${cell.code}7`);
      const c1 = worksheet.getCell(`${cell.code}6`);
      c1.font = { bold: true, size: 11 };
      c1.alignment = { vertical: 'middle', horizontal: 'center' };
      c1.value = cell.str;
    });
    worksheet.mergeCells(`I6:K6`);
    const c1 = worksheet.getCell(`I6`);
    c1.value = '扣款项目';
    c1.font = { bold: true, size: 11 };
    c1.alignment = { vertical: 'middle', horizontal: 'center' };
    const cellVals = [{ code: 'I7', str: '代扣' }, { code: 'J7', str: '代缴' }, { code: 'K7', str: '借支' }];
    cellVals.forEach(cell => {
      const c1 = worksheet.getCell(`${cell.code}`);
      c1.alignment = { vertical: 'middle', horizontal: 'center' };
      c1.font = { bold: true, size: 11 };
      c1.value = cell.str;
    });
    /* 设置全局样式 */
    const headerStyle = {
      font: { bold: true, size: 12 },
      alignment: { vertical: 'middle', horizontal: 'center' },

    };
    const currentRow = worksheet.getRow(1);
    currentRow.height = 40;
    /* 添加表头样式 */
    const headerRow = worksheet.getRow(6);
    // headerRow.values = [
    //   '编号', '姓名', '身份证编码', '联系方式', '工种',
    //   '进场日期', '退厂日期','应发工资','扣款项目','', '','实发工资','银行卡号','劳务合同编号','确认人'
    // ];
    // headerRow.eachCell(cell => Object.assign(cell, headerStyle));
    /* 添加示例数据（实际应从数据库获取） */
    const sampleData = salaries;
    // 处理数据行
    sampleData.forEach((rowData, index) => {
      const row = worksheet.addRow({
        index: index + 1,
        ...rowData,
        actualPay: Number(rowData.actualPay),
        shouldPay: Number(rowData.shouldPay),
      });

      // 设置数据行样式
      row.eachCell(cell => {
        cell.alignment = { vertical: 'middle', horizontal: 'center' };
        // @ts-ignore
        cell.border = headerStyle.border;
      });
    });
    const firstRow = worksheet.getRow(1);

    // 设置第一行所有单元格的字体大小
    firstRow.eachCell({ includeEmpty: true }, function(cell) {
      cell.font = {
        ...cell.font,
        size: 18,
      };
    });
    /* 添加合计行 */
    // @ts-ignore
    const totalRow = worksheet.addRow([
      '分包单位申请金额小计 （盖章）', '', '', '', '',
    ]);
    worksheet.mergeCells(`A${totalRow.number}:E${totalRow.number}`);

    totalRow.font = { bold: true };
    totalRow.eachCell(cell => cell.alignment = { vertical: 'middle', horizontal: 'center' });


    const footerRow2 = worksheet.addRow([]);
    worksheet.mergeCells(`A${footerRow2.number}:O${footerRow2.number}`);
    footerRow2.getCell(1).value = '单位（盖章）：                         工区负责人审核：                         日期：';
    setRangeBorder(worksheet, `A1:O${sampleData.length + 9}`);
    const buffer: any = await workbook.xlsx.writeBuffer();
    return buffer;
  } catch (err) {
    console.log(err);
  }
}

export default {
  attendanceRecord, salaryRecord,
};