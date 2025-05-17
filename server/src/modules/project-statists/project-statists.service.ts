import { Injectable } from '@nestjs/common';
import { CreateProjectStatistDto } from './dto/create-project-statist.dto';
import { UpdateProjectStatistDto } from './dto/update-project-statist.dto';
import { responseMessage } from '@/utils';
import { PrismaService } from '@/modules/prisma/prisma.service';
import { SiteProjectService } from '@/modules/site-project/site_project.service';

@Injectable()
export class ProjectStatistsService {
  constructor(private readonly prisma: PrismaService, private projectPrisma: SiteProjectService) {
  }

  async getStatisticsList() {
    const orgList = await this.prisma.organization.findMany();
    console.log(orgList);
    orgList.forEach(async (org) => {
      const result = await this.prisma.project.findMany({
        where: {
          org_id:org.id,
        },
      });
      result.forEach((item) => {
        this.getStatis(item.id);
      });
    });

  }

  async getStatis(id: string) {
    try {
      // 1. 先获取项目基本信息
      const project: any = await this.prisma.project.findUnique({
        where: { id },
        select: { start_date: true, end_date: true, organization: true },
      });

      const result = await this.prisma.project.findUnique({
        where: {
          id,
        },
        select: {
          id: true,
          project_name: true,
          start_date: true,
          end_date: true,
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
          organization: {
            select: {
              id: true,
            },
          },
          Purchase:{
            select: {
              amount:true
            }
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
                  position_code_dict: {
                    select: {
                      name: true,
                    },
                  },
                  attendance: {
                    where: {
                      attendance_date: { gte: new Date(project.start_date), lte: new Date(project.end_date) },
                    },
                  },
                },
              },
            },
          },
        },
      });
      // 项目总工时  =  该项目下的所有人员的工时相加
      // 项目人员工资支出  =  加班工资 +正常工资 +奖金
      // 加班工资 =  每日 总工时  -  设置的固定上班时长 * 每日工资/固定工时  * 加班时长倍数
      let totalTime = 0;
      // 加班工资
      let overFlowWage = 0;
      // 正常工资
      let naturalWages = 0;
      // 加班总时长
      let overFlowTime = 0;
      let thatTime = 0;
      // 每小时工资
      let price = 0;
      let overFlowPrice = 0;
      result.projectToEmployee.forEach((item: any) => {
        // 加班工资每小时多少
        price = item.emloyees.price / project.organization.working_hours;
        // 加班工资 每小时；
        overFlowPrice = price * project.organization.overtime_multiple;
        (item.emloyees.attendance || []).forEach((attendance: any) => {
          totalTime += attendance.check_in_time;
          if (attendance.check_in_time > project.organization.working_hours) {
            let oTime = attendance.check_in_time - project.organization.working_hours;
            overFlowTime += oTime;
            overFlowWage += oTime * overFlowPrice;
          } else {
            let zTime = attendance.check_in_time - (attendance.check_in_time - project.organization.working_hours);
            thatTime += zTime;
            naturalWages += price * overFlowPrice;
          }
        });
      });
      let amount = 0;
      if(result.Purchase.length > 0) {
        amount= result.Purchase.reduce((acc: any, item: any) => acc+(Number(item.amount)||0), 0);
      }
      let obj = {
        // 该项目的人员数量
        projectId: id,
        employeeNum: result.projectToEmployee.length,
        totalTime: totalTime,
        overtimeWage: overFlowWage,
        naturalWages: naturalWages,
        expenditureForProcurement: amount,
      };
      const createResult = await this.prisma.project_statistics.upsert({
        where: {
          projectId: id,
        },
        update: obj,
        create: {
          projectId: id,
          ...obj,
        },
      });
      console.log(createResult);
      // return responseMessage<any>(createResult);
    } catch (error) {
      return responseMessage(null, '查询失败', -1);
    }
  }


  create(createProjectStatistDto: CreateProjectStatistDto) {
    return 'This action adds a new projectStatist';
  }

  async findAll() {
    const records = await this.prisma.project_statistics.findMany();
    return responseMessage<any>(({
      records,
    }));
  }

  async findProjectsAll() {
    const records = await this.prisma.project_statistics.findMany();

    return responseMessage<any>(({
      records,
    }));
  }

  findOne(id: number) {
    return `This action returns a #${id} projectStatist`;
  }

  update(id: number, updateProjectStatistDto: UpdateProjectStatistDto) {
    return `This action updates a #${id} projectStatist`;
  }

  remove(id: number) {
    return `This action removes a #${id} projectStatist`;
  }
}
