import { Injectable } from '@nestjs/common';
import { CreateAttendanceDto } from './dto/create-attendance.dto';
import { UpdateAttendanceDto } from './dto/update-attendance.dto';
import { PrismaService } from '@/modules/prisma/prisma.service';
import { DictionaryService } from '@/modules/system-manage/dictionary/dictionary.service';
import { responseMessage } from '@/utils';
import { CreateEmployeeDto } from '@/modules/employee/dto/create-employee.dto';
import dayjs from 'dayjs';

function getTodayDateString() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`; // 假设数据库中日期格式为 YYYY-MM-DD
}

@Injectable()
export class AttendanceService {
  constructor(private readonly prisma: PrismaService, private dictionaryService: DictionaryService) {

  }

  async create(data: CreateAttendanceDto[]) {
    try {
      const today = getTodayDateString();
      const results = [];
      for (const singleData of data) {
        const record = await this.prisma.attendance.upsert({
          where: {
            employee_id_attendance_date: {
              employee_id: singleData.employee_id,
              attendance_date: singleData.signInDate || today,
            },
          },
          update: {
            signStatus: singleData.signStatus,
            overtime_hours:singleData?.overtime_hours||0,
          },
          create: {
            org_id: singleData.org_id,
            project_id: singleData.project_id,
            signStatus: singleData.signStatus,
            overtime_hours:singleData?.overtime_hours||0,
            attendance_date: singleData.signInDate ||today,
            Employee: {
              connect: { id: singleData.employee_id },
            },
          },
        });
        results.push(record);
      }

      return responseMessage<CreateAttendanceDto[]>(results);
    } catch (err) {
      return responseMessage(err, '创建失败', -1);
    } finally {
      await this.prisma.$disconnect();
    }
  }

  findAll(params: any) {
    // 根据项目id  以及项目的起止日期查询 该项目下的所有员工的考勤信息
    const { project_id, start_date, end_date } = params;
    if (!project_id || !start_date || !end_date) {
      return responseMessage(null, '项目id、开始日期、结束日期，是必传项', -1);
    }
    try {
      const records = this.prisma.attendance.findMany({
        where: {
          project_id,
          attendance_date: {
            gte: start_date,
            lte: end_date,
          },
        },
        include: {
          Employee: true,
        },
      });
      return responseMessage<CreateEmployeeDto>(records);
    } catch (err) {
      return responseMessage(err, '查询失败', -1);
    }

  }

  async findDetail(params: any) {
    // 根据项目id 查询 该项目下的所有员工的考勤信息
    const { project_id, start_date, end_date } = params;
    if (!project_id) {
      return responseMessage(null, '项目id不能为空', -1);
    }
    try {
      // 查询每天的考勤数据
      const dailyAttendance = await this.prisma.attendance.groupBy({
        by: ['attendance_date'], // 按日期分组
        where: {
          project_id: project_id, // 根据 project_id 过滤
          attendance_date: {
            gte: start_date, // 开始日期
            lte: end_date, // 结束日期
          },
        },
        _count: {
          employee_id: true, // 统计每天的总人数
          _all: true, // 统计总记录数（可选）
        },
      });

      // 查询每天的出勤人数
      const dailyPresentAttendance = await this.prisma.attendance.groupBy({
        by: ['attendance_date'], // 按日期分组
        where: {
          project_id: project_id, // 根据 project_id 过滤
          signStatus: '1', // 出勤状态为 "present"
        },
        _count: {
          employee_id: true, // 统计每天的出勤人数
        },
      });

      // 将出勤人数映射到每天的考勤数据中
      const presentCountMap = new Map(
        dailyPresentAttendance.map((day) => [day.attendance_date, day._count.employee_id]),
      );

      // 处理每天的考勤数据
      const records = dailyAttendance.map((day) => {
        const totalCount = day._count.employee_id; // 每天的总人数
        const presentCount = presentCountMap.get(day.attendance_date) || 0; // 每天的出勤人数
        const absentCount = totalCount - presentCount; // 每天的缺勤人数
        const attendanceRate = (presentCount / totalCount) * 100; // 每天的出勤率
        console.log(records);
        return {
          date: day.attendance_date,
          total: totalCount,
          presentCount,
          absentCount,
          rate: `${attendanceRate.toFixed(0)}`, // 保留两位小数
        };
      });
      return responseMessage<CreateEmployeeDto>(records);
    } catch (err) {
      return responseMessage(err, '查询失败', -1);
    }

  }

  async findOne(id: string,day: string) {
    console.log(day,'------------------------------------------');
    if(!day) {
      return responseMessage(null,'日期不能为空',-1)
    }
    if (!id) {
      return responseMessage(null, '人员id不能为空', -1);
    }
    // 获取当前日期
    const now = new Date(day);
    // 获取本月的第一天
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    // 获取下个月的第一天
    const nextMonth = new Date(now.getFullYear(), now.getMonth() + 1, 1);
    // 获取本月的最后一天
    const endOfMonth = new Date(nextMonth.getTime() - 1);
    const records = await this.prisma.attendance.findMany({
      where: {
        employee_id: id,
        attendance_date: {
          gte: dayjs(startOfMonth).format('YYYY-MM-DD'),
          lte: dayjs(endOfMonth).format('YYYY-MM-DD'),
        },
      },
      include:{
        Employee: {
          select:{
            price:true
          }
        },
      }
    });
    console.log(records);
    let price:number = 0; //人员单价
    let hource_price:number = 0// 人员小时价
    let overtime_unit_price:number = 0// 人员小时价
    let siginDay:number = 0; //当月签到天数
    let overtime:number = 0; // 当月加班时长
    let overtime_wages:number = 0; // 当月的加班工资
    let wages:number = 0; // 当月的正常签到工资
    let accumulated_wages:number = 0; // 当月的累计工资
    if(records.length) {
      let orgId = records[0].org_id;
      price = records[0].Employee.price.toNumber()||0;
      console.log(price,'------------------------');
      const org = await this.prisma.organization.findUnique({
        where: {
          id: orgId,
        }
      })
      // 获取本公司的正常天工作时长
      // 获取本公司加班工资倍数
     const {working_hours,overtime_multiple} = org;
      // 人员小时价格
      hource_price = price /working_hours;
      // 本月累计签到天数
      siginDay = records.length;
      // 本月累计加班时长
      records.forEach(ele => {
        overtime+=ele.overtime_hours;
      })
      if(!overtime_multiple) {
        return false;
      }
      overtime_unit_price = hource_price *overtime_multiple.toNumber() || 0
      // 本月加班工资 = (人员单价/正常天工作时长)*1.5*加班时长
      overtime_wages = overtime_unit_price * overtime;
      wages = siginDay * price;
      // 本月累计工资 = 正常签到工资 + 加班工资
      accumulated_wages = wages+overtime_wages;
    }
    const response = {
      siginDay, // 签到天数
      overtime_wages, //加班工资
      overtime,//加班总时长
      accumulated_wages,//本月累计工资
      overtime_unit_price,
      price,
      wages,
      list: records,

    }
    console.log(response);
    return responseMessage<any>(response);
  }

  update(id: number, updateAttendanceDto: UpdateAttendanceDto) {
    return `This action updates a #${id} attendance`;
  }

  remove(id: number) {
    return `This action removes a #${id} attendance`;
  }
}
