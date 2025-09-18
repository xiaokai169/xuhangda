// src/purchase/purchase.service.ts
import { Inject, Injectable, NotFoundException, Scope } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePurchaseDto } from './dto/create-purchase.dto';
import { UpdatePurchaseDto } from './dto/update-purchase.dto';
import { responseMessage } from '@/utils';
import { PurchaseResponseDto } from './dto/purchase-response.dto';
import * as ExcelJS from 'exceljs';
import dayjs from 'dayjs';
import * as XLSX from 'xlsx';
import { ParamsPurchaseDto } from '@/modules/purchase/dto/params-purchase.dto';
import { REQUEST } from '@nestjs/core';

@Injectable({ scope: Scope.REQUEST })
@Injectable()
export class PurchaseService {
  constructor(@Inject(REQUEST) private readonly request: Request & {
    user: { orgId: string; sub: string }
  },private prisma: PrismaService) {

  }

  // 创建采购记录
  async create(createPurchaseDto: CreatePurchaseDto) {
    const result = await this.prisma.purchase.create({
      data: {
        ...createPurchaseDto,
        orgId: this.request.user.orgId,
        purchase_date:dayjs(createPurchaseDto.purchase_date).toDate()

  },
    });
    return responseMessage<any>(result);
  }

  // 查询所有采购记录
  async findAll(params?: ParamsPurchaseDto) {
    const { name, manufacturer } = params?params: { name: undefined, manufacturer:undefined };
    const records = await this.prisma.purchase.findMany({
      where: {
        'name': {
          'contains': name || '',
        },
        'orgId': this.request.user.orgId,
        manufacturer:{
          contains: manufacturer || '',
        }
      },
      include: {
        project: {
          select: {
            projectName: true,
          },
        },
      },
      orderBy: {
        purchase_date: 'desc',
      },
    });
    records.forEach(record => {
      if (record.projectId && record.project.projectName) {
        if (!record['projectName']) {
          record['projectName'] = '';
        }
        record['projectName'] = record.project.projectName;
      }
    });
    return responseMessage<any>(({
      records,
    }));
  }
// 统计
  async findAllTotal(params: ParamsPurchaseDto) {
    const { name,projectId,manufacturer } = params;
    const allCount = await this.prisma.purchase.aggregate({
      _sum:{
        amount:true
      }
    })
    const records = await this.prisma.purchase.groupBy({
     by:['orgId'],
      _sum:{
        amount:true
      },
      where: {
       orgId: this.request.user.orgId,
        projectId:projectId,
        manufacturer:{
          contains:manufacturer
        }
      }
    });
    const result = {
      allCount:allCount._sum.amount||0,
      records,
    }
    return responseMessage<any>(result);
  }
  async exportWorkersToExcel(params) {
//     // 获取数据
    const items = await this.findAll();
    console.log(items);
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
    worksheet.mergeCells('A1:F1');
    worksheet.getCell('A1').value = '陕西旭航达建设工程有限公司';
    worksheet.getCell('A1').alignment = { vertical: 'middle', horizontal: 'center' };
    worksheet.getCell('A1').font = { bold: true, size: 16 };
    // 设置单位名称（合并单元格）
    for (let row = 1; row <= 1; row++) {
      const currentRow = worksheet.getRow(row);
      currentRow.height = 30;
      currentRow.eachCell((cell) => {
        cell.fill = backgroundColor;
      });
    }
    // 设置表头
    const headers = [
      '货名及规格', '采购日期', '单位', '数量',
      '单价', '金额（元）',
    ];
    worksheet.addRow(headers);
    const headerRow = worksheet.getRow(3);
    headerRow.eachCell((cell) => {
      cell.alignment = { horizontal: 'center' };
    });
    // 设置数据行
    // org_id        String?
    //   name          String        @db.VarChar(50) // 采购名称
    // unit          String?       @db.VarChar(50) // 采购名称
    //   purchase_date DateTime // 采购日期
    // quantity      String? // 采购数量
    //   price         Decimal?      @db.Decimal(10, 2) // 单价
    //     amount        Decimal       @db.Decimal(10, 2) // 采购金额
    // manufacturer  String?       @db.VarChar(50) // 厂家（非必填）
    //   remarks       String?       @db.VarChar(200) // 备注
    //   createdAt     DateTime      @default(now())
    // updatedAt     DateTime      @default(now())
    // org           Organization? @relation(fields: [org_id], references: [id])
    (items.data.records || []).forEach((item, index) => {
      worksheet.addRow([
        item.name,
        item.purchase_date ? dayjs(item.purchase_date).format('YYYY-MM-DD') : '',
        item.unit,
        Number(item.quantity),
        Number(item.price),
        Number(item.amount),
      ]);
    });
    const startRow = 1;
    const endRow = (items.data.records || []).length + 3;
    const startCol = 1;
    const endCol = headers.length;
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
      { width: 30 }, { width: 22 }, { width: 8 },
      { width: 8 }, { width: 8 }, { width: 10 },
    ];
    // 生成文件流
    return await workbook.xlsx.writeBuffer();
  }

  private transformRow(item: any, orgId: string): any {
    // org_id        String
    // name          String        @db.VarChar(50) // 采购名称
    // purchase_date String        @db.VarChar(30) // 采购日期
    // quantity      String // 采购数量
    // price         Decimal       @db.Decimal(10, 2) // 单价
    // amount        Decimal       @db.Decimal(10, 2) // 采购金额
    let date = null;
    if (item['采购日期']) {
      let dateObj = XLSX.SSF.parse_date_code(item['采购日期']);
      date = dateObj.y + '-' + dateObj.m + '-' + dateObj.d;
    }
    return {
      name: item['货名及规格'],
      purchase_date: item['采购日期'] ? dayjs(date).toDate() : null,
      org_id: orgId,
      unit: item['单位'],
      quantity: item['数量'] ? String(item['数量']) : null,
      price: item['单价'],
      amount: item['金额（元）'],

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
        '序号', '货名及规格', '采购日期', '单位', '数量',
        '单价', '金额（元）',
      ],
      range: startRow,
    });
    // 过滤空行并格式化数据
    let list = data
      .filter(item => item['序号'] && item['货名及规格'])
      .map((item) => this.transformRow(item, orgId));
    const results = await Promise.allSettled(
      list.map(async (item) => {
        // resourceList.push(this.create(item,1))
        try {
          const newEmployee = await this.prisma.purchase.create(
            {
              data: item,
              // where: { name:item.name },
              // update: item,
              // create:{
              //   ...item,
              //   name:item.name
              // },
            });
          return { status: 'success', data: newEmployee };
        } catch (err) {
          return {
            status: 'error',
            data: item, // 返回原始数据
            error: err, // 解析错误原因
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

  // 根据ID查询单个采购记录
  async findOne(id: string) {
    const purchase = await this.prisma.purchase.findUnique({
      where: { id },
    });
    if (!purchase) {
      throw new NotFoundException(`Purchase with ID ${id} not found`);
    }
    return purchase;
  }

  // 更新采购记录
  async update(id: string, updatePurchaseDto: UpdatePurchaseDto) {
    const flag = await this.findOne(id); // 确认记录存在
    if (!flag) {
      return responseMessage(null, 'id不存在', -1);
    }
    const { name, amount, manufacturer, purchase_date, quantity, remarks, projectId } = updatePurchaseDto;
    const result = await this.prisma.purchase.update({
      where: { id },
      data: { name, amount, manufacturer, purchase_date: dayjs(purchase_date).toDate(), quantity, remarks, projectId },
    });
    return responseMessage<PurchaseResponseDto>(result);
  }

  // 删除采购记录
  async remove(id: string) {
    const flag = await this.findOne(id); // 确认记录存
    if (!flag) {
      return responseMessage(null, 'id不存在', -1);
    }
    const result = await this.prisma.purchase.delete({
      where: { id },
    });
    return responseMessage<PurchaseResponseDto>(result);
  }
}