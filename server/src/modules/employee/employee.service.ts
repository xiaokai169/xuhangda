import { Injectable } from '@nestjs/common';
import { CreateEmployeeDto } from './dto/create-employee.dto';
import { UpdateEmployeeDto } from './dto/update-employee.dto';
import { ParamsEmployeeDto } from './dto/params-employee.dto';
import { ResponseEmployeetDto } from './dto/resource-employee.dto';
import { PrismaService } from '@/modules/prisma/prisma.service';
import { DictionaryService } from '@/modules/system-manage/dictionary/dictionary.service';
import { responseMessage } from '@/utils';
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

  constructor(private readonly prisma: PrismaService, private dictionaryService: DictionaryService) {
    dictionaryService.findAll({ type: '', code: '', current: 0, is_enabled: 0, name: '', size: 0 }).then(res => {
      this.dictList = res.data;
    });
  }

  getparams(body): CreateEmployeeDto & { is_del: string } {
    const keys = [
      'employee_name',
      'gender',
      'id_number',
      'hire_date',
      'bank_card',
      'opening_bank',
      'address',
      'phone',
      'education',
      'price',
      'major',
      'email',
      'emergency_contact_name',
      'emergency_contact_phone',
      'marital_status',
      'social_security_number',
      'probation_end_date',
      'contract_start_date',
      'contract_end_date',
      'certification',
      'employee_status',
      'photo',
      'ethnicity',
      'political_status',
      'work_location',
      'employee_category',
      'health_status',
      'introduction',
      'recommender_name',
      'recommender_contact',
      'employee_number',
      'graduate_school',
      'graduate_date',
      'social_security_base',
      'provident_fund_base',
      'recruitment_channel',
      'resignation_reason',
      'resignation_date',
      'is_del',
      'org_id',
      'position_code',
    ];
    const data = keys.reduce((acc, curr, index) => {
      if (curr === 'social_security_base' || curr === 'provident_fund_base') {
        acc[curr] = null;
      } else if (curr === 'is_del') {
        acc[curr] = '1';
      } else {
        acc[curr] = null;

      }
      return acc;
    }, {} as CreateEmployeeDto & { is_del: string });
    keys.forEach((key) => {
      if (body[key]) {
        if (key === 'is_del') {
          data[key] = '1';
        }
        if (key == 'price') {
          data[key] = Number(body[key]);
        } else {
          data[key] = body[key];

        }
      }
    });
    return data;
  }

  async create(body: CreateEmployeeDto) {
    try {
      const data = this.getparams(body);
      const records = await this.prisma.employee.create({
        data: data,
      });
      return responseMessage<CreateEmployeeDto>(records);
    } catch (err) {
      if (err.code === 'P2002') {
        return responseMessage(null, '名称、电话、身份证号、银行卡号不可重复', -1);
      }
      return responseMessage(err, '创建失败', -1);
    }
  }

  async findAll(body: ParamsEmployeeDto) {
    try {
      let where = {};
      let take;
      let skip;
      if (body.size) {
        take = Number(body.size);
        skip = (Number(body.current) - 1) * take;
      } else {
        take = 1000;
        skip = 0;
      }
      let keys = Object.keys(body);
      if (keys.length > 1) {
        keys.forEach((key) => {
          if (body[key] && key !== 'size' && key !== 'current' && key !== 'project_id'&&key!=='signInDate') {
            where[key] = body[key];
          }
          if(key === 'project_id'){
            where['projectToEmployee'] = {
              some: {
                project_id: body.project_id,
              },
            };
          }
        });
      }
      where['is_del'] = '1';
      // 获取今天的日期
      console.log(body.signInDate);
      const today = body.signInDate||getTodayDateString(); // 获取当前日期字符串
      const records =await this.prisma.employee.findMany({
        take,
        skip,
        where: where,
        select: {
          id: true,
          employee_name: true,
          gender: true,
          phone: true,
          id_number: true,
          hire_date: true,
          price: true,
          position_code: true,
          employee_category: true,
          employee_status: true,
          createdAt: true,
          employee_status_dict:{
            select:{
              name:true
            }
          },
          position_code_dict:{
            select:{
              name:true
            }
          },
          employee_category_dict:{
            select:{
              name:true
            }
          },
          projectToEmployee:{
            include:{
              projects:{
                select:{
                  id:true,
                  project_name:true
                }
              }
            }
          },
          org:{
            select:{
              id: true,
              name:true
            }
          },
          attendance: {
            where: {
              attendance_date: {
                equals: today,
              }
            },
            select: {
              signStatus: true
            }
          },
        },
      });
      const total = await this.prisma.employee.count({ where });
      return responseMessage<CommonType.PageResponse<ResponseEmployeetDto>>({
        records,
        total,
        current: Number(body.current||0),
        size: take,
      });
    } catch (error) {
      return responseMessage(null, '查询失败', -1);
    }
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
    try {
      const {
        employee_name,
        gender,
        id_number,
        hire_date,
        org_id,
        // is_del,
        bank_card,
        opening_bank,
        address,
        phone,
        position_code,
        education,
        price,
        major,
        email,
        emergency_contact_name,
        emergency_contact_phone,
        marital_status,
        social_security_number,
        probation_end_date,
        contract_start_date,
        contract_end_date,
        certification,
        employee_status,
        photo,
        ethnicity,
        political_status,
        work_location,
        employee_category,
        health_status,
        introduction,
        recommender_name,
        recommender_contact,
        employee_number,
        graduate_school,
        graduate_date,
        social_security_base,
        provident_fund_base,
        recruitment_channel,
        resignation_reason,
        resignation_date,
      } = body;

      const records = await this.prisma.employee.update({
        where: {
          id,
        },
        data: {
          employee_name,
          gender,
          id_number,
          hire_date,
          org_id,
          is_del: '1',
          bank_card,
          opening_bank,
          address,
          phone,
          position_code,
          education,
          price,
          major,
          email,
          emergency_contact_name,
          emergency_contact_phone,
          marital_status,
          social_security_number,
          probation_end_date,
          contract_start_date,
          contract_end_date,
          certification,
          employee_status,
          photo,
          ethnicity,
          political_status,
          work_location,
          employee_category,
          health_status,
          introduction,
          recommender_name,
          recommender_contact,
          employee_number,
          graduate_school,
          graduate_date,
          social_security_base,
          provident_fund_base,
          recruitment_channel,
          resignation_reason,
          resignation_date,

        },
      });
      return responseMessage<CreateEmployeeDto>(records);
    } catch (err) {
      if (err.code === 'P2002') {
        return responseMessage(null, '姓名、身份证号、联系电话 不可重复', -1);
      }
      return responseMessage(null, '创建失败', -1);
    }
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
