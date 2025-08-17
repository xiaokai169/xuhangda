import { Injectable, Session } from '@nestjs/common';
import { CreateAttendanceDto } from './dto/create-attendance.dto';
import { UpdateAttendanceDto } from './dto/update-attendance.dto';
import { PrismaService } from '@/modules/prisma/prisma.service';
import { DictionaryService } from '@/modules/system-manage/dictionary/dictionary.service';
import { EmployeeService } from '@/modules/employee/employee.service';
import { MessageService } from '@/modules/administrative/message/message.service';
import { FileToolService } from '@/modules/file-tool/file-tool.service';
import { responseMessage } from '@/utils';
import { CreateEmployeeDto } from '@/modules/employee/dto/create-employee.dto';
import dayjs from 'dayjs';
import xlsxExcel from '@/utils/xlsxFile';
import { AuthGuard } from '@nestjs/passport';
import * as ExcelJS from 'exceljs';

function getTodayDateString() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`; // 假设数据库中日期格式为 YYYY-MM-DD
}

@Injectable()
export class AttendanceService {
  constructor(private readonly prisma: PrismaService, private EmployeeService: EmployeeService, private MessageService: MessageService, private fileToolService: FileToolService) {

  }

  private buildHeader(worksheet: ExcelJS.Worksheet, font: any, borders: any) {
    // 标题合并单元格
    worksheet.mergeCells('A1:AH1');
    worksheet.getCell('A1').value = '2025年1月份（3月1日—3月31日）考勤表';
    worksheet.getCell('A1').font = { ...font, size: 14 };
    worksheet.getCell('A1').alignment = { vertical: 'middle', horizontal: 'center' };

    // 添加其他标题信息...
  }

  async checkAndUpdateMissingSignIn() {
    const today = dayjs().subtract(1, 'day').startOf('day').toDate();
    // 查询今天没有签到记录的员工考勤信息
    const missingSignInAttendances = await this.prisma.attendance.findMany({
      where: {
        signStatus: {
          not: {
            in: ['1', '2', '3', '4', '5', '6'],
          },
        },
        attendance_date: {
          lte: today,
        },
      },
    });
    // 将未签到的记录状态更新为缺卡
    for (const attendance of missingSignInAttendances) {
      await this.prisma.attendance.update({
        where: { id: attendance.id },
        data: { signStatus: '6' },
      });
    }

    return missingSignInAttendances.map(attendance => attendance.id);
  }


  async createAttendance(date: Date) {
    try {
      //获取登录的用户信息
      // const useInfo =
      const employee = await this.EmployeeService.findAll({ pageSize: 1000, page: 1 });
      if (employee.data.records && employee.data.records.length > 0) {
        const results = await Promise.allSettled(
          employee.data.records.map(async (item) => {
            try {
              let attendance_date = dayjs().startOf('day').toDate();
              if (date) attendance_date = dayjs(date).startOf('day').toDate();
              const res = await this.prisma.attendance.upsert({
                where: {
                  // 指定唯一性条件（例如：员工ID + 日期）
                  employee_id_attendance_date: {
                    employee_id: item.id,    // 关联的员工ID
                    attendance_date: attendance_date,
                  },
                },
                update: {}, // 存在时更新空对象（相当于跳过）
                create: {
                  signStatus: '99',
                  check_in_time: null,
                  attendance_date: attendance_date,
                  Employee: {
                    connect: { id: item.id },
                  },
                },
              });
              return { status: 'success', data: res };
            } catch (err) {
              return {
                status: 'error',
                data: item, // 返回原始数据
                error: '重复', // 解析错误原因
              };
            }
          }),
        );
        return responseMessage(results, '成功', 200);
      } else {
        return responseMessage(employee.data.records, '暂无人员', 200);
      }
      return responseMessage({}, '成功', 200);
    } catch (err) {
      return responseMessage(err, '错误', -1);
    }
  }

  private colLetterToNumber(letters: string) {
    letters.split('').reduce((num, letter) =>
      num * 26 + parseInt(letter, 36) - 9, 0);

  }

  private setRangeBorder(
    worksheet: ExcelJS.Worksheet,
    range: string,  // 格式如 "A3:AH10"
    borderType: ExcelJS.BorderStyle = 'thin',
  ) {
    // 解析区域范围
    const [startCell, endCell] = range.split(':');

    // 获取起始行列号
    const startCol = this.colLetterToNumber(startCell.replace(/\d+/g, ''));
    const startRow = parseInt(startCell.match(/\d+/)[0]);

    // 获取结束行列号
    const endCol = this.colLetterToNumber(endCell.replace(/\d+/g, ''));
    const endRow = parseInt(endCell.match(/\d+/)[0]);

    // 遍历所有单元格
    for (let row: any = startRow; row <= endRow; row++) {
      for (let col: any = startCol; col <= endCol; col++) {
        const cell: any = worksheet.getCell(row, col);

        // 设置四周边框（保留原有样式）
        cell.border = {
          ...cell.border,  // 保留可能存在的其他边框设置
          top: { style: borderType },
          left: { style: borderType },
          bottom: { style: borderType },
          right: { style: borderType },
        };
      }
    }
  }

  async exportAttendanceRecordsMonth(queryParams?: any) {
    let date = queryParams.dateStr || dayjs().format('YYYY-MM-DD');
    try {
      const startOfMonth = dayjs(date).startOf('month').format('YYYY-MM-DD');
      const endOfMonth = dayjs(date).endOf('month').format('YYYY-MM-DD');
      const whereConditions: any = {};

// 动态添加 name 条件（仅在有值时）
      if (queryParams.name) {
        whereConditions.name = {
          contains: queryParams.name,
        };
      }

// 动态添加 gender 条件（仅当非空）
      if (queryParams.gender !== undefined && queryParams.gender !== '') {
        whereConditions.gender = queryParams.gender;
      }

// 动态添加 position_code 条件
      if (queryParams.position_code !== undefined && queryParams.position_code !== '') {
        whereConditions.position_code = queryParams.position_code;
      }

// 同理处理关联模型的条件
      const include = {
        attendance: {
          where: {
            attendance_date: {
              gte: dayjs(startOfMonth).endOf('day').toDate(),
              lte: dayjs(endOfMonth).endOf('day').toDate(),
            },
          },
        },
        org: {
          select: { name: true },
        },
        position_code_dict: {
          select: { name: true },
        },
      };

// 仅当 org_id 存在时添加 org 条件
      if (queryParams.org_id) {
        include.org['where'] = {
          id: queryParams.org_id,
        };
      }

// 仅当需要时添加 position_code_dict
      include.position_code_dict = {
        select: { name: true },
      };
      const resource = await this.prisma.employee.findMany({
        where: whereConditions,
        include,
      });
      date = dayjs(date).format('YYYY-MM');

      function getAttendanceFn(i, item) {
        let attendance = item.attendance.find(e => e.attendance_date && dayjs(`${date}-${i + 1}`).isSame(dayjs(e.attendance_date), 'day') && ['1', '2', '3', '4'].includes(e.signStatus));
        return attendance ? (attendance.check_in_time || '') : '';
      }

      let arr: any = resource.map((item, index) => {
        return {
          id: index + 1,
          name: item.name,
          idNumber: item.idNumber,
          contact: item.phone,
          type: item.position_code_dict.name,
          ...Object.fromEntries(Array.from({ length: 31 }, (_, i) => [`day${i + 1}`, getAttendanceFn(i, item)])),
          confirmer: '',
        };
      });
      let orgName = resource[0].org.name;
      const resFile = await xlsxExcel.attendanceRecord(
        {
          title: `${dayjs(date).format('YYYY')}年${dayjs(date).format('MM')}月份考勤表`,
          subTitle: `支付周期：${dayjs(date).startOf('month').format('YYYY年MM月DD日')} - ${dayjs(date).endOf('month').format('YYYY年MM月DD日')}`,
          company: `施工单位：${queryParams.orgName || ''}`,
          fen: `分包单位：${queryParams.subpackage || orgName}`,
          filePath: './upload/',
          data: arr,
        });
      const orginPath = await this.fileToolService.saveGeneratedFile({
        fileName: `${dayjs(date).format('YYYY')}年${dayjs(date).format('MM')}月份考勤表.xlsx`,
        fileType: 'excel',
        buffer: resFile,
      });
      return responseMessage({ url: orginPath.url }, '创建成功', 200);
    } catch (err) {
      return responseMessage(err, '创建失败', -1);
    }
  }

  async thereIsOne(session: CommonType.SessionInfo) {
    //   6点的时候如果考勤中还有未记录的则发消息提醒
    const startOfMonth = dayjs().startOf('day').toDate();
    const endOfMonth = dayjs().endOf('day').toDate();
    const resource = await this.prisma.attendance.findMany({
      where: {
        signStatus: '0',
        attendance_date: {
          gte: dayjs(startOfMonth).endOf('day').toDate(),
          lte: dayjs(endOfMonth).endOf('day').toDate(),
        },
      },
    });
    if (resource.length) {
      const message: any = {
        title: '签到录入提醒',
        content: '今天的考勤信息还没有录入，请录入',
        pinned: false,
        status: 'ACTIVE',
      };
      const result = await this.MessageService.create(message, session);
      return result;
    } else {
      return false;
    }
  }

  async create(data: CreateAttendanceDto[]) {
    try {
      const today = getTodayDateString();
      const results = [];
      for (const singleData of data) {
        // 获取目标日期的起始和结束时刻
        const targetDate = dayjs(singleData.signInDate).isValid()
          ? dayjs(singleData.signInDate)
          : dayjs(today);
        const startOfDay = targetDate.startOf('day').toDate(); // 当天0点
        const endOfDay = targetDate.endOf('day').toDate(); // 当天23:59:59.999

        const record = await this.prisma.attendance.upsert({
          where: {
            employee_id_attendance_date: {
              employee_id: singleData.employee_id,
              attendance_date: {
                gte: startOfDay, // 大于等于当天0点
                lte: endOfDay,    // 小于等于当天结束
              } as any,
            },
          },
          update: {
            signStatus: singleData.signStatus,
          },
          create: {
            signStatus: singleData.signStatus,
            check_in_time: singleData?.check_in_time || 0,
            attendance_date: singleData.signInDate || today,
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

  async findAll(params: any) {
    // 根据项目id  以及项目的起止日期查询 该项目下的所有员工的考勤信息
    const { signInDate, name, gender, org_id, position_code, project_id, status } = params;

    if (!signInDate) {
      return responseMessage(null, '请传入签到日期', -1);
    }
    try {
      let whereCondition = {};
      if (project_id) {
        whereCondition = {
          some: {
            project_id: project_id,
          },
        };
      }
      const convertStr = (str: any): string => {
        if (str) {
          return {
            'QD_001': '1',
            'QD_002': '2',
            'QD_003': '3',
            'QD_004': '4',
            'QD_005': '5',
            'QD_006': '6',
          }[str];
        }

      };

      const recordList = await this.prisma.attendance.findMany({
        orderBy: {
          signStatus: 'desc',
        },
        where: {
          signStatus: status ? convertStr(status) : undefined,
          attendance_date: {
            gte: dayjs(signInDate).startOf('day').toDate(),
            lte: dayjs(signInDate).endOf('day').toDate(),
          },
          Employee: {
            name: {
              contains: name,
            },
            gender: gender,
            org: {
              id: org_id,
            },
            projectToEmployee: whereCondition,
            position_code_dict: {
              code: position_code,
            },
          },
        },
        include: {
          Employee: true,
        },
      });
      if (recordList.length == 0 && !status) {
          await this.createAttendance(dayjs(signInDate).toDate());
      }
      const records = (recordList || []).map(ele => {
        let Employee = Object.assign({}, ele.Employee);
        delete ele.Employee;
        return {
          ...ele,
          ...Employee,
        };
      });
      return responseMessage<CreateEmployeeDto>({ records: records });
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
          Employee: {
            projectToEmployee: {
              some: {
                project_id: project_id,
              },
            },
          },
          attendance_date: {
            gte: dayjs(start_date).startOf('day').toDate(), // 开始日期
            lte: dayjs(end_date).endOf('day').toDate(), // 结束日期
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
          signStatus: {
            in: ['1', '2', '3'],
          },
          Employee: {
            projectToEmployee: {
              some: {
                project_id: project_id,
              },
            },
          },
          attendance_date: {
            gte: dayjs(start_date).startOf('day').toDate(), // 开始日期
            lte: dayjs(end_date).endOf('day').toDate(), // 结束日期
          },
        },
        _count: {
          employee_id: true, // 统计每天的出勤人数
        },
      });
      // 将出勤人数映射到每天的考勤数据中
      const presentCountMap = new Map(
        dailyPresentAttendance.map((day) => [String(day.attendance_date), day._count.employee_id]),
      );

      // 处理每天的考勤数据
      const records = dailyAttendance.map((day) => {
        const totalCount = day._count.employee_id; // 每天的总人数
        const presentCount = presentCountMap.get(String(day.attendance_date)) || 0; // 每天的出勤人数
        const absentCount = totalCount - presentCount; // 每天的缺勤人数
        const attendanceRate = (presentCount / totalCount) * 100; // 每天的出勤率
        return {
          date: day.attendance_date,
          total: totalCount,
          presentCount,
          absentCount,
          rate: `${attendanceRate.toFixed(0)}`, // 保留两位小数
        };
      });
      return responseMessage(records);
    } catch (err) {
      console.log(err);
      return responseMessage(err, '查询失败', -1);
    }

  }

  async findOne(id: string, day: string) {
    if (!day) {
      return responseMessage(null, '日期不能为空', -1);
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
          gte: dayjs(startOfMonth).endOf('day').toDate(),
          lte: dayjs(endOfMonth).endOf('day').toDate(),
        },
      },
      include: {
        Employee: {
          select: {
            price: true,
            org: {
              select: {
                id: true,
              },
            },
          },

        },
      },
    });
    let price: number = 0; //人员单价
    let hource_price: number = 0;// 人员小时价
    let overtime_unit_price: number = 0;// 人员小时价
    let siginDay: number = 0; //当月签到天数
    let overtime: number = 0; // 当月加班时长
    let overtime_wages: number = 0; // 当月的加班工资
    let wages: number = 0; // 当月的正常签到工资
    let accumulated_wages: number = 0; // 当月的累计工资
    if (records.length) {
      let orgId = records[0].Employee.org.id;
      price = records[0].Employee.price ? records[0].Employee.price.toNumber() : 0;
      const org = await this.prisma.organization.findUnique({
        where: {
          id: orgId,
        },
      });
      // 获取本公司的正常天工作时长
      // 获取本公司加班工资倍数
      const { working_hours, overtime_multiple } = org;
      // 人员小时价格
      hource_price = price / working_hours;
      // 本月累计签到天数
      siginDay = records.length;
      // 本月累计加班时长
      records.forEach(ele => {
        let checkTime = ele.check_in_time - working_hours;
        if (checkTime > 1) {
          overtime += checkTime;
        }

      });
      if (!overtime_multiple) {
        return false;
      }
      overtime_unit_price = hource_price * overtime_multiple.toNumber() || 0;
      // 本月加班工资 = (人员单价/正常天工作时长)*1.5*加班时长
      overtime_wages = overtime_unit_price * overtime;
      wages = siginDay * price;
      // 本月累计工资 = 正常签到工资 + 加班工资
      accumulated_wages = wages + overtime_wages;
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

    };
    return responseMessage<any>(response);
  }

  async update(data: UpdateAttendanceDto[]) {
    try {
      const results = [];
      for (const singleData of data) {
        // 统一转换为UTC时区的当天起始时间
        const attendanceDate = dayjs(singleData.signInDate).startOf('day').toDate();

        const record = await this.prisma.attendance.upsert({
          where: {
            employee_id_attendance_date: {
              employee_id: singleData.employee_id,
              attendance_date: attendanceDate, // 使用UTC时间
            },
          },
          update: {
            signStatus: singleData.signStatus,
            check_in_time: singleData.check_in_time,
            remarks: singleData.remarks,
            updatedAt: new Date(), // 显式更新更新时间
          },
          create: {
            signStatus: singleData.signStatus,
            check_in_time: singleData?.check_in_time || 0,
            attendance_date: attendanceDate, // 同样使用UTC时间
            Employee: { connect: { id: singleData.employee_id } },
            createdAt: new Date(),
            updatedAt: new Date(),
          },
        });
        results.push(record);
      }
      return responseMessage(results); // 返回实际操作结果
    } catch (err) {
      // 打印详细错误日志
      console.error('Prisma upsert error:', err.message);
      return responseMessage([], `更新失败: ${err.message}`, -1);
    }
    // 移除 finally 中的 $disconnect()
  }

  getFileAttendanceRecords() {

  }

  remove(id: number) {
    return `This action removes a #${id} attendance`;
  }
}
