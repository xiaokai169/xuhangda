import { Injectable } from '@nestjs/common';
import { CreateSiteProjectDto } from './dto/create-site_project.dto';
import { UpdateSiteProjectDto } from './dto/update-site_project.dto';
import { ResponseSiteProjectDto } from './dto/resource-site_project.dto';
import { PrismaService } from '@/modules/prisma/prisma.service';
import { responseMessage } from '@/utils';
import { ParamsSiteProjectDto } from '@/modules/site-project/dto/params-site_project.dto';
import { RESPONSE_MSG } from '@/enums';
import { DictionaryService } from '@/modules/system-manage/dictionary/dictionary.service';
import { UserManageService } from '@/modules/system-manage/user-manage/user-manage.service';
import dayjs from 'dayjs';

@Injectable()
export class SiteProjectService {
  dictList: any;

  constructor(private readonly prisma: PrismaService, private dictionaryService: DictionaryService, private UserManageService: UserManageService) {
    this.dictList = dictionaryService.findAll({ type: 'XMZT', code: '', current: 0, is_enabled: 0, name: '', size: 0 });
  }

  setStatus(startDate: string, endDate: string) {
    let status = 'XMZT_001';
    const currentDate = new Date();
    let start = new Date(startDate);
    let end = new Date(endDate);
    if (!startDate || !endDate) {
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

  getprogressFn(startDate: string, endDate: string): number {
    const start = dayjs(startDate);
    const end = dayjs(endDate);
    // 获取总天数
    const totalDays = end.diff(start, 'day');
    // 获取过去了多少天
    const thatDate = dayjs();
    const passedDays = thatDate.diff(start, 'day');
    // 计算百分比
    if (dayjs().isAfter(dayjs(end))) {
      return 100;
    }
    const progress = Math.round((passedDays / totalDays) * 100);
    return progress;
  }

  async create(body: CreateSiteProjectDto, user) {
    let employeeList = body.employeeList || [];
    if (employeeList.length) {
      employeeList = employeeList.map(item => ({ employee_id: item.id }));
    }
    try {
      const {
        orgId,
        projectName,
        startDate,
        endDate,
        leaderId,
        projectDescription,
        priority,
        budget,
        actualCost,
        customer,
        contractId,
        remarks,
      } = body;
      let projectStatus = this.setStatus(startDate, endDate);
      let progress: string;
      if (startDate && endDate) {
        projectStatus = this.setStatus(startDate, endDate);
        // 项目状态
        progress = String(this.getprogressFn(startDate, endDate));
        // 项目进度
      }

      const records = await this.prisma.project.create({
        data: {
          projectName,
          startDate,
          endDate,
          orgId,
          projectStatus,
          leaderId,
          projectDescription,
          priority,
          isDel: '1',
          budget,
          projectToEmployee: {
            create: employeeList,
          },
          actualCost,
          progress,
          customer,
          contractId,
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

  async findAll(params: ParamsSiteProjectDto, user) {
    try {
      const where = { isDel: '1' };
      if (params.projectName) {
        where['projectName'] = {
          contains: params.projectName,
        };
      }

      if (params.projectStatus) {
        where['projectStatus'] = params.projectStatus;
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
      if (params.leaderId) {
        where['leaderId'] = params.leaderId;
      }
      if (params.startDate && params.endDate) {
        where['startDate'] = {
          gte: params.startDate,
          lte: params.endDate,
        };
      }
      const orgin = await this.UserManageService.findOne(user.sub);
      if (params.orgId) {
        where['orgId'] = orgin.data.orgId;
      }
      const take = Number(params.size) || 1000;
      const skip = ((Number(params.current) - 1) * take) || 0;
      const records = await this.prisma.project.findMany({
        skip,
        take,
        where,
        select: {
          id: true,
          projectName: true,
          startDate: true,
          endDate: true,
          priority: true,
          budget: true,
          actualCost: true,
          progress: true,
          customer: true,
          remarks: true,
          createdAt: true,
          statusDict: {
            select: {
              name: true,
            },
          },
          priorityDict: {
            select: {
              name: true,
            },
          },
          organization: {
            select: {
              id: true,
              name: true,
            },
          },
          projectToEmployee: true,
          project_statistics: true,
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
        select: {
          id: true,
          projectName: true,
          startDate: true,
          endDate: true,
          priority: true,
          budget: true,
          actualCost: true,
          progress: true,
          customer: true,
          remarks: true,
          createdAt: true,
          statusDict: {
            select: {
              name: true,
            },
          },
          priorityDict: {
            select: {
              name: true,
            },
          },
          organization: {
            select: {
              id: true,
            },
          },
          projectToEmployee: {
            include: {
              emloyees: {
                select: {
                  id: true,
                  gender: true,
                  name: true,
                  phone: true,
                  price: true,
                  positionCodeDict: {
                    select: {
                      name: true,
                    },
                  },
                },
              },
            },
          },
        },

      });
      return responseMessage<ResponseSiteProjectDto>(result);
    } catch (error) {
      return responseMessage(null, '查询失败', -1);
    }

  }

  async detailStatus(params: { id: string; startDate?: string; endDate?: string; signStatus?: string }) {
    const { id, startDate, endDate, signStatus = '1' } = params;
    // 1. 直接聚合计算加班总时长（避免内存循环）
    const aggregateResult = await this.prisma.attendance.aggregate({
      _sum: { check_in_time: true },
      where: {
        signStatus:{
          in :['1','2']
        },
        attendance_date: {
          gte: dayjs(startDate).startOf('day').toDate() || undefined,
          lte: dayjs(endDate).endOf('day').toDate() || undefined,
        },
        Employee: {
          projectToEmployee: { some: { project_id: id } }, // 关联到当前项目
        },
      },
    });
    // 2. 查询项目及关联员工考勤明细（扁平化查询）
    const projectWithAttendance = await this.prisma.project.findUnique({
      where: { id },
      select: {
        projectName: true,
        projectToEmployee: {
          select: {
            emloyees: {
              select: {
                id: true,
                name: true,
                attendance: {
                  where: {
                    signStatus:{
                      in :['1','2']
                    },
                    attendance_date: {
                      gte: dayjs(startDate).startOf('day').toDate() || undefined,
                      lte: dayjs(endDate).endOf('day').toDate() || undefined,
                    },
                  },
                  select: { check_in_time: true, attendance_date: true },
                },
              },
            },
          },
        },
      },
    });
    projectWithAttendance.projectToEmployee = projectWithAttendance.projectToEmployee.map(ele=>{
      return {
        ...ele,
        id:ele.emloyees.id,
        name:ele.emloyees.name,
         emloyessTotal: ele.emloyees?.attendance?.reduce((acc,num:any)=>acc+num.check_in_time,0),
      }
    })
    return responseMessage({
      totalOvertime: aggregateResult._sum.check_in_time || 0,
      details: projectWithAttendance,
    });
  }

  async update(id: string, body: UpdateSiteProjectDto) {

    const {
      projectName,
      startDate,
      endDate,
      orgId,
      leaderId,
      projectDescription,
      priority,
      budget,
      actualCost,
      progress,
      customer,
      contractId,
      remarks,
    } = body;
    let employeeList = body.employeeList || [];
    if (employeeList.length) {
      employeeList = employeeList.map(item => ({ employee_id: item.id }));
    }
    try {
      const result = await this.prisma.project.update({
        where: { id },
        data: {
          projectName,
          startDate,
          endDate,
          orgId,
          leaderId,
          projectDescription,
          priority,
          budget,
          actualCost,
          progress,
          customer,
          contractId,
          projectToEmployee: {
            deleteMany: {}, // 删除所有现有关联
            create: employeeList,
          },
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
        data: { isDel: '2' },
      });
      return responseMessage<UpdateSiteProjectDto>(result);
    } catch (error) {
      return responseMessage(error, RESPONSE_MSG.ERROR, -1);
    }
  }
}
