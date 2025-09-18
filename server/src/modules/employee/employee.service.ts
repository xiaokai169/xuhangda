import { Injectable } from '@nestjs/common';
import { CreateEmployeeDto } from './dto/create-employee.dto';
import { UpdateEmployeeDto } from './dto/update-employee.dto';
import { ParamsEmployeeDto } from './dto/params-employee.dto';
import { ResponseEmployeetDto } from './dto/resource-employee.dto';
import { PrismaService } from '@/modules/prisma/prisma.service';
import { DictionaryService } from '@/modules/system-manage/dictionary/dictionary.service';
import { responseMessage } from '@/utils';
import * as XLSX from 'xlsx';
import { Dictionary } from '@/modules/system-manage/dictionary/entities/dictionary.entity';
import { ResponseSiteProjectDto } from '@/modules/site-project/dto/resource-site_project.dto';
import { Prisma } from '@prisma/client';
import * as ExcelJS from 'exceljs';
import dayjs from 'dayjs';
import { TenantAwarePrismaService } from '../prisma/tenant-aware-prisma.service';

function getTodayDateString() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`; // 假设数据库中日期格式为 YYYY-MM-DD
}

@Injectable()
export class EmployeeService {
  dictList: any;

  private getFieldName(field: string): string {
    const fieldMap = {
      idNumber: '身份证号',
      recordNumber: '档案编号',
      phone: '手机号',
    };
    return fieldMap[field] || '唯一字段';
  }

  constructor(private readonly prisma: TenantAwarePrismaService, private dictionaryService: DictionaryService) {
    dictionaryService.findAll({ type: '', code: '', current: 0, is_enabled: 0, name: '', size: 0 }).then(res => {
      this.dictList = res.data;
    });
  }

  private getDictionaryBy(name: string) {
    const obj = this.dictList.find((dict: any) => dict.name === name);
    return obj.code;
  }

  private formatExcelDate(excelDate) {
    if (!excelDate) return null;
    // Excel 日期转换逻辑（根据实际格式调整）

      return dayjs(excelDate).format('YYYY-MM-DD');

  }

  private parsePrismaError(error: unknown) {
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      switch (error.code) {
        case 'P2002':
          const meta = error.meta as { target: string[] };
          return `唯一性冲突（字段：${meta.target.join(', ')}）`;
        case 'P2003':
          return `外键约束失败（${error.meta?.field_name}）`;
        case 'P2025':
          return `关联记录不存在（${error.meta?.cause}）`;
        default:
          return `数据库错误（${error.code}）`;
      }
    }
    return '未知错误';
  }

  private transformRow(item: Record<string, any>, orgId: string): {
    employeeStatus: string;
    orgId: string;
    positionCode: string;
    name: any;
    idNumber: any;
    age: any;
    gender: string;
    address: any;
    archiveNumber: any;
    phone: string;
    price: any;
    assessmentScore: number;
    entryDate: string;
    exitDate: string;
    org_id: string;
    position_code: any;
    employee_status: string;
    employee_category: string;
    remarks: any
  } {
    return {
      employeeStatus: '', orgId: '', positionCode: '',
      name: item['姓名'],
      idNumber: item['身份证号'],
      age: item['年龄'],
      gender: item['性别'] == '男' ? '1' : '2',
      address: item['家庭住址'],
      archiveNumber: item['档案编号'],
      phone: String(item['联系电话']),
      price: item['单价'],
      assessmentScore: Number(item['考核成绩']),
      entryDate: this.formatExcelDate(item['进场时间']),
      exitDate: this.formatExcelDate(item['退场时间']),
      org_id: orgId,
      position_code: this.getDictionaryBy(item['岗位']),
      employee_status: 'YGZT_001',
      employee_category: 'YGLB_001',
      remarks: item['备注']
    };
  }

  async importAll(file: Express.Multer.File, orgId: string) {
    const buffer = file.buffer;
    const workbook = XLSX.read(buffer, { type: 'buffer' });
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];
    // 定义数据起始行（跳过表头和单位信息）
    const startRow = 3; // 数据从第4行开始（0-based index）

    // 转换数据为 JSON 格式
    const data = XLSX.utils.sheet_to_json(worksheet, {
      header: [
        '序号', '姓名', '身份证号', '年龄', '性别',
        '家庭住址', '岗位', '单位/部门', '档案编号',
        '联系电话', '考核成绩', '进场时间', '退场时间', '备注',
      ],
      range: startRow,
    });
    // 过滤空行并格式化数据
    let list = data
      .filter(item => item['序号'])
      .map((item) => this.transformRow(item, orgId));
    const results = await Promise.allSettled(
      list.map(async (item) => {
        // resourceList.push(this.create(item,1))
        try {
          const newEmployee = await this.prisma.employee.create(
            {
              data: item,
            });
          return { status: 'success', data: newEmployee };
        } catch (err) {
          return {
            status: 'error',
            data: item, // 返回原始数据
            error: this.parsePrismaError(err), // 解析错误原因
          };
        }
      }),
    );

    // 分类统计结果
    const successItems = results.filter((r) => r.status === 'fulfilled' && r.value.status === 'success');
    const failedItems = results.filter((r) => r.status === 'fulfilled' && r.value.status === 'error');
    return responseMessage({
      total: list.length,
      successCount: successItems.length,
      failedCount: failedItems.length,
      success: successItems.map((r: any) => r.value.data),
      failed: failedItems.map((r: any) => ({
        data: r.value.data,
        reason: r.value.error,
      })),
    }, '成功', 200);
  }

  async exportWorkersToExcel(params: ParamsEmployeeDto) {
    // 获取数据
    const items = await this.findAll(params);
    if (!items.data || !items.data.records) return responseMessage(null, '导出失败', -1);
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('Sheet1');
    // 定义背景颜色
    const backgroundColor: ExcelJS.Fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: '17D1E7' } };
// 设置表头和数据行的边框样式
    const setCellBorder = (cell: ExcelJS.Cell) => {
      cell.border = {
        top: { style: 'thin' },
        left: { style: 'thin' },
        bottom: { style: 'thin' },
        right: { style: 'thin' },
      };
    };
    // 设置标题行（合并单元格）
    worksheet.mergeCells('A1:N1');
    worksheet.getCell('A1').value = '水塔班组人员信息档案台账';
    worksheet.getCell('A1').alignment = { vertical: 'middle', horizontal: 'center' };
    worksheet.getCell('A1').font = { bold: true, size: 16 };
    // 设置单位名称（合并单元格）
    worksheet.mergeCells('A2:N2');
    worksheet.getCell('A2').value = '单位名称：陕西佛坪抽水蓄能电站泄洪排沙洞进出口土建及金属结构设备采购、安装工程项目经理部';
    worksheet.getCell('A2').alignment = { vertical: 'middle', horizontal: 'left' };
    for (let row = 1; row <= 2; row++) {
      const currentRow = worksheet.getRow(row);
      currentRow.height = 30;
      currentRow.eachCell((cell) => {
        cell.fill = backgroundColor;
      });
    }
    // 设置表头
    const headers = [
      '姓名', '身份证号', '年龄', '性别',
      '家庭住址', '工种', '公司', '档案编号',
      '联系电话', '考核成绩', '单价/日',
      '进场时间', '退场时间', '备注',
    ];
    worksheet.addRow(headers);
    const headerRow = worksheet.getRow(3);
    headerRow.eachCell((cell) => {
      cell.alignment = { horizontal: 'center' };
    });
    // 设置数据行
    (items.data.records || []).forEach((item, index) => {
      worksheet.addRow([
        item.name,
        item.idNumber,
        item.age,
        item.gender == '1' ? '男' : '女',
        item.address,
        item.position_code_dict.name,
        item.org.name,
        item.archive_number,
        item.phone,
        item.assessmentScore,
        item.price,
        item.entryDate ? dayjs(item.entryDate).format('YYYY-MM-DD') : null,
        item.exitDate ? dayjs(item.exitDate).format('YYYY-MM-DD') : null,
        item.remarks,
      ]);
    });
    const startRow = 1;
    const endRow =(items.data.records || []).length+3;
    const startCol = 1;
    const endCol =  headers.length;
// 遍历指定范围的单元格并设置边框
    for (let row = startRow; row <= endRow; row++) {
      for (let col = startCol; col <= endCol; col++) {
        const cell = worksheet.getCell(row, col);
        cell.border = {
          top: { style: 'thin', color: { argb: 'FF000000' } },
          left: { style: 'thin', color: { argb: 'FF000000' } },
          bottom: { style: 'thin', color: { argb: 'FF000000' } },
          right: { style: 'thin', color: { argb: 'FF000000' } },
        };
      }
    }
    // 设置列宽
    worksheet.columns = [
      { width: 8 }, { width: 22 }, { width: 8 },
      { width: 8 }, { width: 40 }, { width: 10 },
      { width: 22 }, { width: 12 }, { width: 15 },
      { width: 8 }, { width: 8 }, { width: 12 },
      { width: 12 }, { width: 12 }, { width: 15 },
    ];
    // 生成文件流
    return await workbook.xlsx.writeBuffer();
  }

  async create(body: CreateEmployeeDto) {
    try {
      let updateList = [
        'name', 'gender', 'age', 'idNumber', 'orgId', 'address', 'phone', 'archiveNumber', 'assessmentScore',
        'positionCode', 'employeeStatus', 'employeeCategory', 'entryDate', 'exitDate', 'remarks', 'openingBank', 'bankCard', 'serviceContractNumber',
        'price', 'isDel'
      ];
      let obj: any = {};
      updateList.forEach((item) => {
        obj[item] = body[item]||null;
      });
      const employee = await this.prisma.employee.create({
        data: {
          ...obj,
          entryDate: new Date(obj.entryDate),
          exitDate: obj.exitDate ? new Date(obj.exitDate) : null,
        },
      });
      return responseMessage<CreateEmployeeDto>(employee);

    } catch (error) {
      if (error.code === 'P2002') {
        const conflictField = error.meta?.target?.[0];
        return responseMessage(null, `${this.getFieldName(conflictField)}已存在`, -1);

      }
    }
  }

  async findAll(body: ParamsEmployeeDto) {
    try {
      let where = {};
      let take;
      let skip;
      if (body.pageSize) {
        take = Number(body.pageSize);
        skip = (Number(body.page) - 1) * take;
      } else {
        take = 1000;
        skip = 0;
      }
      let keys = Object.keys(body);
      if (keys.length > 1) {
        keys.forEach((key) => {
          if (body[key] && key !== 'pageSize' && key !== 'page'&& key !== 'current' && key !== 'size' && key !== 'project_id' && key !== 'signInDate') {
            where[key] = body[key];
          }

        });
      }
      where['isDel'] = '1';
      // 获取今天的日期
      const records = await this.prisma.employee.findMany({
        take,
        skip,
        where: where,
        orderBy: {
          createdAt: 'desc',
        },
        select: {
          id: true,
          name: true,
          gender: true,
          phone: true,
          idNumber: true,
          archive_number: true,
          assessmentScore: true,
          address: true,
          exitDate: true,
          entryDate: true,
          price: true,
          position_code: true,
          employee_category: true,
          employee_status: true,
          remarks: true,
          // createdAt: true,
          employee_status_dict: {
            select: {
              name: true,
            },
          },
          position_code_dict: {
            select: {
              name: true,
            },
          },
          employee_category_dict: {
            select: {
              name: true,
            },
          },

          org: {
            select: {
              id: true,
              name: true,
            },
          },

        },
      });
      const total = await this.prisma.employee.count({ where });
      return responseMessage<CommonType.PageResponse<ResponseEmployeetDto>>({
        records,
        total,
        current: Number(body.page || 0),
        size: take,
      });
    } catch (error) {
      return responseMessage(null, '查询失败', -1);
    }
  }
  async findSalary(dateStr: string) {
    try {
      let where = {};
      const thatMonth = dayjs(dateStr).subtract(1, 'month').format('YYYY-MM');
      let startDate = dayjs(thatMonth).startOf('month').toDate();
      let endDate = dayjs(thatMonth).endOf('month').toDate();
      where['isDel'] = '1';
      // 获取今天的日期
      const records = await this.prisma.employee.findMany({
        where: where,
        orderBy: {
          createdAt: 'desc',
        },
          include: {
            attendance:{
              where: {
                attendance_date:{
                  gte: startDate,
                  lt: endDate

                }
              }
            }
          }

      });
      return responseMessage<CommonType.PageResponse<ResponseEmployeetDto>>(records);
    } catch (error) {
      return responseMessage(null, '查询失败', -1);
    }
  }

  async findOne(id: string) {
    try {
      const detail = await this.prisma.employee.findUnique({
        where: {
          id,
          isDel: '1',
        },
      });
      return responseMessage<ResponseEmployeetDto>(detail);
    } catch (error) {
      return responseMessage(null, '查询失败', -1);
    }
  }

  async update(id: string, body: UpdateEmployeeDto) {
    let updateList = [
      'name', 'gender', 'age', 'idNumber', 'org_id', 'address', 'phone', 'archive_number', 'assessmentScore',
      'position_code', 'employee_status', 'employee_category', 'entryDate', 'exitDate', 'remarks',
      'price', 'isDel',
    ];


    try {
      let update: any = {};
      updateList.map(ele => {
        update[ele] = body[ele];
      });
      const records = await this.prisma.employee.update({
        where: {
          id,
        },
        data: {
          ...update,
          entryDate: dayjs(update.entryDate).toString(),
          exitDate: update.exitDate ?dayjs(update.exitDate).toString()  : null,
        },
      });
      return responseMessage<CreateEmployeeDto>(records);
    } catch (err) {
      if (err.code === 'P2002') {
        return responseMessage(null, '姓名、身份证号、联系电话 不可重复', -1);
      }
      return responseMessage(null, '修改失败', -1);
    }
  }

  async remove(id: string) {
    try {

      const records = await this.prisma.employee.update({
        where: {
          id,
        },
        data: {
          isDel: '2',
        },
      });
      return responseMessage<CreateEmployeeDto>(records);
    } catch (err) {
      if (err.code === 'P2002') {
        return responseMessage(null, '项目名称已经存在', -1);
      }
      return responseMessage(null, '创建失败', -1);
    }
  }
}
