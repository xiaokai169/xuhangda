import { Injectable } from '@nestjs/common';
import { CreateSiteProjectDto } from './dto/create-site_project.dto';
import { UpdateSiteProjectDto } from './dto/update-site_project.dto';
import { ResponseSiteProjectDto } from './dto/resource-site_project.dto';
import { PrismaService } from '@/modules/prisma/prisma.service';
import { responseMessage } from '@/utils';
import { ParamsSiteProjectDto } from '@/modules/site-project/dto/params-site_project.dto';
import { RESPONSE_MSG } from '@/enums';
import { DictionaryService } from '@/modules/system-manage/dictionary/dictionary.service';
import { UserManageService } from '@/modules/system-manage/user-manage/user-manage.service'
@Injectable()
export class SiteProjectService {
  dictList: any;

  constructor(private readonly prisma: PrismaService, private dictionaryService: DictionaryService,private UserManageService: UserManageService) {
    this.dictList = dictionaryService.findAll({ type: 'XMZT', code: '', current: 0, is_enabled: 0, name: '', size: 0 });
  }
setStatus(start_date: string, end_date: string) {
  let status = 'XMZT_001';
  const currentDate = new Date();
  let start = new Date(start_date);
  let end = new Date(end_date);
  if(!start_date || !end_date) {
    return status;
  }
  if (start <= currentDate && end >= currentDate) {
    status = 'XMZT_002';
  } else if (start > currentDate) {
    status = 'XMZT_001';
  } else if (end < currentDate) {
    status = 'XMZT_003';
  }
    return status;
}
  async create(body: CreateSiteProjectDto,user) {
    const employeeList = []
    try {
      const {
        project_name,
        start_date,
        end_date,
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
      let project_status = this.setStatus(start_date, end_date);
      const orgin = await  this.UserManageService.findOne(user.sub)
        const company_id = orgin.data.orgId;
      const records = await this.prisma.project.create({
        data: {
          project_name,
          start_date,
          end_date,
          company_id,
          project_status,
          leader_id,
          project_description,
          priority,
          is_del: '1',
          budget,
          projectToEmployee:{
            create:employeeList.map(employee_id=>({
              employee_id,
            }))
          },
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

  async findAll(params: ParamsSiteProjectDto,user) {
    try {
      const where = {is_del: '1'};
      if (params.project_name) {
        where['project_name'] = {
          contains: params.project_name,
        };
      }

      if (params.project_status) {
        where['project_status'] = params.project_status;
      }
      if (params.priority) {
        where['priority'] = params.priority;
      }
      if (params.progress) {
        where['progress'] = params.progress;
      }
      if (params.customer) {
        where['customer'] = params.customer;
      }
      if (params.leader_id) {
        where['leader_id'] = params.leader_id;
      }
      if (params.start_date && params.end_date) {
        where['start_date'] = {
          gte: params.start_date,
          lte: params.end_date,
        };
      }
      const orgin = await  this.UserManageService.findOne(user.sub)
      if (params.company_id) {
        where['company_id'] = orgin.data.orgId;
      }
      const take = Number(params.size)||1000;
      const skip = ((Number(params.current) - 1) * take)||0;
      const records = await this.prisma.project.findMany({
        skip,
        take,
        where,
        select: {
          id: true,
          project_name: true,
          start_date: true,
          end_date: true,
          company_id: true,
          priority: true,
          budget: true,
          actual_cost: true,
          progress: true,
          customer: true,
          remarks: true,
          createdAt: true,
          status_dict: {
            select: {
              name: true,
            },
          },
          priority_dict: {
            select: {
              name: true,
            },
          },
          company: {
            select: {
              id: true,
              company_name: true,
            },
          },
        },
        orderBy: [
          { createdAt: 'desc' }, // 如果sort相同，再按照createdAt字段降序
        ],
      });
      const total = await this.prisma.project.count({ where });
      return responseMessage<CommonType.PageResponse<ResponseSiteProjectDto>>({
        records,
        total,
        current: Number(params.current),
        size: take,
      });
    } catch (error) {
      return responseMessage(null, '查询失败', -1);
    }
  }

  async findOne(id: string) {
    try {
      const result = await this.prisma.project.findUnique({
        where: {
          id,
        },
      });
      return responseMessage<ResponseSiteProjectDto>(result);
    } catch (error) {
      return responseMessage(null, '查询失败', -1);
    }

  }

  async update(id: string, body: UpdateSiteProjectDto) {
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
    try {
      const result = await this.prisma.project.update({
        where: { id },
        data: {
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
        },
      });
      return responseMessage<UpdateSiteProjectDto>(result);
    } catch (error) {
      return responseMessage(error, RESPONSE_MSG.ERROR, -1);
    }

  }

  async remove(id: string) {
    try {
      const result = await this.prisma.project.update({
        where: { id },
        data: { is_del: '2' },
      });
      return responseMessage<UpdateSiteProjectDto>(result);
    } catch (error) {
      return responseMessage(error, RESPONSE_MSG.ERROR, -1);
    }
  }
}
