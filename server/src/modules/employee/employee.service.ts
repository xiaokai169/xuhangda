import { Injectable } from '@nestjs/common';
import { CreateEmployeeDto } from './dto/create-employee.dto';
import { UpdateEmployeeDto } from './dto/update-employee.dto';
import { PrismaService } from '@/modules/prisma/prisma.service';
import { DictionaryService } from '@/modules/system-manage/dictionary/dictionary.service';
import { responseMessage } from '@/utils';

@Injectable()
export class EmployeeService {
  constructor(private readonly prisma: PrismaService, private dictionaryService: DictionaryService) {}
  async create(body: CreateEmployeeDto) {
    try {
      const {
        project_name,
        start_date,
        end_date,
        company_id,
        leader_id,
        project_description,
        priority,
        budget,
        actual_cost,
        progress,
        customer,
        contract_id,
        remarks,
      } = body;
      // let project_status = this.setStatus(start_date, end_date);

      const records = await this.prisma.project.create({
        data: {
          project_name,
          start_date,
          end_date,
          company_id,
          // project_status,
          leader_id,
          project_description,
          priority,
          is_del: '1',
          budget,
          actual_cost,
          progress,
          customer,
          contract_id,
          remarks,
        },
      });
      return responseMessage<CreateSiteProjectDto>(records);
    } catch (err) {
      if (err.code === 'P2002') {
        return responseMessage(null, '项目名称已经存在', -1);
      }
      return responseMessage(null, '创建失败', -1);
    }
  }

  async findAll() {
    return `This action returns all employee`;
  }

  async findOne(id: string) {
    return `This action returns a #${id} employee`;
  }

  async update(id: string, updateEmployeeDto: UpdateEmployeeDto) {
    return `This action updates a #${id} employee`;
  }

  async remove(id: string) {
    return `This action removes a #${id} employee`;
  }
}
