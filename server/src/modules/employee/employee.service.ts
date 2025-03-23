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
      phone: '手机号'
    };
    return fieldMap[field] || '唯一字段';
  }
  constructor(private readonly prisma: PrismaService, private dictionaryService: DictionaryService) {
    dictionaryService.findAll({ type: '', code: '', current: 0, is_enabled: 0, name: '', size: 0 }).then(res => {
      this.dictList = res.data;
    });
  }
  private formatExcelDate(excelDate) {
    if (!excelDate) return null;
    // Excel 日期转换逻辑（根据实际格式调整）
    if (typeof excelDate === 'number') {
      return new Date((excelDate - 25569) * 86400 * 1000);
    }
    return excelDate; // 如果已经是字符串格式直接返回
  }
  private transformRow(item:Record<string, any>):CreateEmployeeDto {
    return {
      name: item['姓名'],
      idNumber: item['身份证号'],
      age: item['年龄'],
      gender: item['性别'],
      address: item['家庭住址'],
      position: item['岗位'],
      department: item['单位/部门'],
      recordNumber: item['档案编号'],
      phone: item['联系电话'],
      assessmentScore: Number(item['考核成绩']),
      entryDate: this.formatExcelDate(item['进场时间']),
      exitDate: this.formatExcelDate(item['退场时间']),
      org_id:'ddf77a54-f644-42dc-a21c-76965c0f51d5',
      position_code:'YGLB_002',
      employee_status:'YGZT_001',
      remarks: item['备注']
    }
  }
  async exportAll(file:Express.Multer.File) {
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
          '联系电话', '考核成绩', '进场时间', '退场时间', '备注'
        ],
        range: startRow
      });

      // 过滤空行并格式化数据
      let list= data
        .filter(item => item['序号'])
        .map((item) => this.transformRow(item));
    list.forEach((item) => {
      this.create(item as CreateEmployeeDto);
    })
    return ''
  }
  async create(body: CreateEmployeeDto,flg?:any) {
    try {
      console.log(body);
      const employee = await this.prisma.employee.create({
        data: {
          ...body,
          entryDate: new Date(body.entryDate),
          exitDate: body.exitDate ? new Date(body.exitDate) : null
        }
      });
      if(!flg){
      return responseMessage<CreateEmployeeDto>(employee);
      }
    } catch (error) {
      if (error.code === 'P2002') {
        const conflictField = error.meta?.target?.[0];
        return responseMessage(null, `${this.getFieldName(conflictField)}已存在`, -1);

      }
      if(!flg){
      return responseMessage(error.message);
      }
    }
  }

  async findAll(body: ParamsEmployeeDto) {
    // try {
    //   let where = {};
    //   let take;
    //   let skip;
    //   if (body.size) {
    //     take = Number(body.size);
    //     skip = (Number(body.current) - 1) * take;
    //   } else {
    //     take = 1000;
    //     skip = 0;
    //   }
    //   let keys = Object.keys(body);
    //   if (keys.length > 1) {
    //     keys.forEach((key) => {
    //       if (body[key] && key !== 'size' && key !== 'current' && key !== 'project_id'&&key!=='signInDate') {
    //         where[key] = body[key];
    //       }
    //       if(key === 'project_id'){
    //         where['projectToEmployee'] = {
    //           some: {
    //             project_id: body.project_id,
    //           },
    //         };
    //       }
    //     });
    //   }
    //   where['is_del'] = '1';
    //   // 获取今天的日期
    //   console.log(body.signInDate);
    //   const today = body.signInDate||getTodayDateString(); // 获取当前日期字符串
    //   const records =await this.prisma.employee.findMany({
    //     take,
    //     skip,
    //     where: where,
    //     select: {
    //       id: true,
    //       employee_name: true,
    //       gender: true,
    //       phone: true,
    //       id_number: true,
    //       hire_date: true,
    //       price: true,
    //       position_code: true,
    //       employee_category: true,
    //       employee_status: true,
    //       createdAt: true,
    //       employee_status_dict:{
    //         select:{
    //           name:true
    //         }
    //       },
    //       position_code_dict:{
    //         select:{
    //           name:true
    //         }
    //       },
    //       employee_category_dict:{
    //         select:{
    //           name:true
    //         }
    //       },
    //       projectToEmployee:{
    //         include:{
    //           projects:{
    //             select:{
    //               id:true,
    //               project_name:true
    //             }
    //           }
    //         }
    //       },
    //       org:{
    //         select:{
    //           id: true,
    //           name:true
    //         }
    //       },
    //       attendance: {
    //         where: {
    //           attendance_date: {
    //             equals: today,
    //           }
    //         },
    //         select: {
    //           signStatus: true
    //         }
    //       },
    //     },
    //   });
    //   const total = await this.prisma.employee.count({ where });
    //   return responseMessage<CommonType.PageResponse<ResponseEmployeetDto>>({
    //     records,
    //     total,
    //     current: Number(body.current||0),
    //     size: take,
    //   });
    // } catch (error) {
    //   return responseMessage(null, '查询失败', -1);
    // }
  }

  async findOne(id: string) {
    try {
      const detail = await this.prisma.employee.findUnique({
        where: {
          id,
          is_del: '1',
        },
      });
      return responseMessage<ResponseEmployeetDto>(detail);
    } catch (error) {
      return responseMessage(null, '查询失败', -1);
    }
  }

  async update(id: string, body: UpdateEmployeeDto) {
    // try {
    //   const {
    //     employee_name,
    //     gender,
    //     id_number,
    //     hire_date,
    //     org_id,
    //     // is_del,
    //     bank_card,
    //     opening_bank,
    //     address,
    //     phone,
    //     position_code,
    //     education,
    //     price,
    //     major,
    //     email,
    //     emergency_contact_name,
    //     emergency_contact_phone,
    //     marital_status,
    //     social_security_number,
    //     probation_end_date,
    //     contract_start_date,
    //     contract_end_date,
    //     certification,
    //     employee_status,
    //     photo,
    //     ethnicity,
    //     political_status,
    //     work_location,
    //     employee_category,
    //     health_status,
    //     introduction,
    //     recommender_name,
    //     recommender_contact,
    //     employee_number,
    //     graduate_school,
    //     graduate_date,
    //     social_security_base,
    //     provident_fund_base,
    //     recruitment_channel,
    //     resignation_reason,
    //     resignation_date,
    //   } = body;
    //
    //   const records = await this.prisma.employee.update({
    //     where: {
    //       id,
    //     },
    //     data: {
    //       employee_name,
    //       gender,
    //       id_number,
    //       hire_date,
    //       org_id,
    //       is_del: '1',
    //       bank_card,
    //       opening_bank,
    //       address,
    //       phone,
    //       position_code,
    //       education,
    //       price,
    //       major,
    //       email,
    //       emergency_contact_name,
    //       emergency_contact_phone,
    //       marital_status,
    //       social_security_number,
    //       probation_end_date,
    //       contract_start_date,
    //       contract_end_date,
    //       certification,
    //       employee_status,
    //       photo,
    //       ethnicity,
    //       political_status,
    //       work_location,
    //       employee_category,
    //       health_status,
    //       introduction,
    //       recommender_name,
    //       recommender_contact,
    //       employee_number,
    //       graduate_school,
    //       graduate_date,
    //       social_security_base,
    //       provident_fund_base,
    //       recruitment_channel,
    //       resignation_reason,
    //       resignation_date,
    //
    //     },
    //   });
    //   return responseMessage<CreateEmployeeDto>(records);
    // } catch (err) {
    //   if (err.code === 'P2002') {
    //     return responseMessage(null, '姓名、身份证号、联系电话 不可重复', -1);
    //   }
    //   return responseMessage(null, '创建失败', -1);
    // }
  }

  async remove(id: string) {
    try {

      const records = await this.prisma.employee.update({
        where: {
          id,
        },
        data: {
          is_del: '2',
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
