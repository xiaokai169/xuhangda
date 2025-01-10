import { Injectable } from '@nestjs/common';
import { CreateSiteProjectDto } from './dto/create-site_project.dto';
import { UpdateSiteProjectDto } from './dto/update-site_project.dto';
import { ResponseSiteProjectDto } from './dto/resource-site_project.dto';
import { PrismaService } from '@/modules/prisma/prisma.service';
import { responseMessage } from '@/utils';
import { ParamsSiteProjectDto } from '@/modules/site-project/dto/params-site_project.dto';
import { RESPONSE_MSG } from '@/enums';

@Injectable()
export class SiteProjectService {
  constructor(private readonly prisma: PrismaService) {
  }

  async create(body: CreateSiteProjectDto) {
    try {
      const {
        project_name,
        start_date,
        end_date,
        company_id,
        project_status,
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

  async findAll(params: ParamsSiteProjectDto) {
    try {
      const where = {};
      if (params.project_name) {
        where['project_name'] = {
          contains: params.project_name,
        };
      }
      if (params.company_id) {
        where['company_id'] = params.company_id;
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
      const take = Number(params.size);
      const skip = (Number(params.current) - 1) * take;
      const records = await this.prisma.project.findMany({
        skip,
        take,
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
      const total = await this.prisma.role.count({ where });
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
    try {
      const result =await this.prisma.company.update({
        where: { id },
        data:body,
      });
      return responseMessage<UpdateSiteProjectDto>(result);
    } catch (error) {
      return responseMessage(error, RESPONSE_MSG.ERROR, -1);
    }

  }
  remove(id: number) {
    return `This action removes a #${id} siteProject`;
  }
}
