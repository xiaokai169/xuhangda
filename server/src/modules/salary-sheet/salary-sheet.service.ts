import { Injectable } from '@nestjs/common';
import { CreateSalarySheetDto } from './dto/create-salary-sheet.dto';
import { UpdateSalarySheetDto } from './dto/update-salary-sheet.dto';
import { PrismaService } from '@/modules/prisma/prisma.service';
import { EmployeeService } from '@/modules/employee/employee.service';
import dayjs from 'dayjs';
import { responseMessage } from '@/utils';
import xlsxObj from '@/utils/xlsxFile';
import { CreateProjectLogDto } from '@/modules/project-log/dto/create-project-log.dto';
import { FileToolService } from '@/modules/file-tool/file-tool.service';
import { TenantAwarePrismaService } from '../prisma/tenant-aware-prisma.service';

@Injectable()
export class SalarySheetService {
  constructor(private readonly prisma: TenantAwarePrismaService, private EmployeeService: EmployeeService, private fileToolService: FileToolService) {

  }

  async create(sheet: CreateSalarySheetDto) {
    try {
      const result = await this.prisma.salarySheet.create({
        data: {
          employeeId: sheet.employeeId,
          shouldPay: sheet.shouldPay,
          actualPay: sheet.actualPay,
          salaryMonth: sheet.salaryMonth,
        },
      });
      return result;
    } catch (error) {
      if (error.code === 'P2002') {
        // 检查触发的唯一约束字段
        return '同一员工在同一个月已存在薪资记录，请勿重复添加';
      }
    }
  }

  async findAll(date: string) {
    const result = await this.prisma.salarySheet.findMany({
      where: {
        salaryMonth: date,
      },
      include: {
        emloyees: {
          include: {
            positionCodeDict: {
              select: {
                name: true,
              },
            },
          },
        },
      },
    });
    const arr = result.map(ele => {
      let emloyees = Object.assign({}, ele.emloyees);
      delete ele.emloyees;
      return {
        positionName: emloyees.positionCodeDict.name,
        ...emloyees,
        ...ele,

      };
    });
    return responseMessage<CreateSalarySheetDto[]>({ records: arr });
  }

  async exportFile(params: any) {
    const result = await this.prisma.salarySheet.findMany({
      where: {
        salaryMonth: params.date,
      },
      include: {
        emloyees: {
          include: {
            positionCodeDict: {
              select: {
                name: true,
              },
            },
          },
        },
      },
    });
    const arr = result.map(ele => {
      let emloyees = Object.assign({}, ele.emloyees);
      delete ele.emloyees;
      return {
        positionName: emloyees.positionCodeDict.name,
        ...emloyees,
        ...ele,

      };
    });
    const resFile:any =await xlsxObj.salaryRecord(arr,params);
    const orginPath = await this.fileToolService.saveGeneratedFile({
      fileName: `工资表${params.date}.xlsx`,
      fileType: 'salary-sheet',
      buffer: resFile,
    });
    return responseMessage({url:orginPath.url}, '创建成功', 200);
  }

  async createSalary(dateStr: string) {
    const result = await this.EmployeeService.findSalary(String(dayjs('2025-05-01').format('YYYY-MM-DD')));
    if (result.code == 200) {
     try {
       result.data.forEach((ele: any) => {
         if (!ele.total) {
           ele.total = 0;
         }
         ele.attendance.forEach((e: any) => {
           if (e.check_in_time != null) {
             ele.total += e.check_in_time;
           }
         });
         // salaryMonth DateTime @map("salary_month")
         // shouldPay   Decimal
         // actualPay   Decimal
         // employeeId String
         this.create({
           employeeId: ele.id,
           shouldPay: ele.total,
           actualPay: ele.total,
           salaryMonth: dayjs(dateStr).format('YYYY-MM'),
         });

       });
     }catch(error) {
       console.log(error);
     }
    }
  }

  findOne(id: number) {
    return `This action returns a #${id} salarySheet`;
  }

  update(id: number, updateSalarySheetDto: UpdateSalarySheetDto) {
    return `This action updates a #${id} salarySheet`;
  }

  remove(id: number) {
    return `This action removes a #${id} salarySheet`;
  }
}
