import * as XLSX from 'xlsx';
import { CreateEmployeeDto } from '@/modules/employee/dto/create-employee.dto';

export class ImportXlsxFile {
  constructor() {
  }
  getXlsxContent(file: Express.Multer.File,header:any,orgId:any,startRow:number) {
    const buffer = file.buffer;
    const workbook = XLSX.read(buffer, { type: 'buffer' });
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];
    // 定义数据起始行（跳过表头和单位信息）

    // 转换数据为 JSON 格式
    const data = XLSX.utils.sheet_to_json(worksheet, {
      header: Object.values(header),
      range: startRow,
    });
    // 过滤空行并格式化数据
    let list = data
      .filter(item => item['序号'])
      .map((item) => this.transformRow(header,item, orgId));
  }
  transformRow(header,item: Record<string, any>, orgId: string): any {
    const arr= Object.keys(header).map(key => {
      return {
        [key]:item[header[key]]
      }
    });
    return arr;
  }
}
