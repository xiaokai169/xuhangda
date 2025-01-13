import { Injectable } from '@nestjs/common';
import { CreateEmployeeDto } from './dto/create-employee.dto';
import { UpdateEmployeeDto } from './dto/update-employee.dto';
import { ParamsEmployeeDto } from './dto/params-employee.dto';
import { ResponseEmployeetDto } from './dto/resource-employee.dto';
import { PrismaService } from '@/modules/prisma/prisma.service';
import { DictionaryService } from '@/modules/system-manage/dictionary/dictionary.service';
import { responseMessage } from '@/utils';

@Injectable()
export class EmployeeService {
  constructor(private readonly prisma: PrismaService, private dictionaryService: DictionaryService) {
  }

  async create(body: CreateEmployeeDto) {
    try {
      const {
        employee_name,
        gender,
        id_number,
        hire_date,
        company_id,
        is_del,
        bank_card,
        opening_bank,
        address,
        phone,
        position,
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

      const records = await this.prisma.employee.create({
        data: {
          employee_name,
          gender,
          id_number,
          hire_date,
          company_id,
          is_del,
          bank_card,
          opening_bank,
          address,
          phone,
          position,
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
        return responseMessage(null, '项目名称已经存在', -1);
      }
      return responseMessage(null, '创建失败', -1);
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
          if (body[key] && key !== 'size' && key !== 'current') {
            where[key] = body[key];
          }
        });
      }
      const list = this.prisma.employee.findMany({
        take, skip,
        where: where,
        select:{
          employee_name:true,
          gender:true,
          id_number:true,
          hire_date:true,
          projectToEmployee: {
           select:{
             projects:{
               select :{
                 project_name: true,
               }
             }
           }
          }
        },

      });
      return responseMessage<ResponseEmployeetDto>(list);
    } catch (error) {
      return responseMessage(null, '查询失败', -1);
    }
  }

  async findOne(id: string) {
    try {
      const detail =this.prisma.employee.findUnique({
        where: {
          id
        }
      })
      return responseMessage<ResponseEmployeetDto>(detail)
    }catch(error) {
      return responseMessage(null,'查询失败',-1)
    }
  }

  async update(id: string, body: UpdateEmployeeDto) {
    try {
      const {
        employee_name,
        gender,
        id_number,
        hire_date,
        company_id,
        is_del,
        bank_card,
        opening_bank,
        address,
        phone,
        position,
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
        where:{
          id
        },
        data: {
          employee_name,
          gender,
          id_number,
          hire_date,
          company_id,
          is_del,
          bank_card,
          opening_bank,
          address,
          phone,
          position,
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
        return responseMessage(null, '项目名称已经存在', -1);
      }
      return responseMessage(null, '创建失败', -1);
    }
  }

  async remove(id: string) {
    try {

      const records = await this.prisma.employee.update({
        where:{
          id
        },
        data: {
          is_del:'2'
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
