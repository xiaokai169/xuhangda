import * as ExcelJS from 'exceljs';
import dayjs from 'dayjs';

interface Data {
  [key: string]: string;
}

interface Param {
  title: string;
  subTitle: string;
  company: string;
  fen: string;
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
  worksheet.mergeCells('A3:k3');
  worksheet.mergeCells('L3:Y3');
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
  c4.value = `制表时间：${dayjs().format('YYYY-MM-DD')}`;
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
    '出勤天数', '确认人', '备注'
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
  firstRow.eachCell({ includeEmpty: true }, function (cell) {
    cell.font = {
      ...cell.font,
      size: 18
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
  return await workbook.xlsx.writeBuffer();
}

export default {
  attendanceRecord,
};