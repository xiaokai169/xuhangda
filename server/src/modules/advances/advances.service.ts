// src/advances/advances.service.ts
import { Inject, Injectable, NotFoundException, Scope } from '@nestjs/common';
import { PrismaService } from '@/modules/prisma/prisma.service';
import { UpdateAdvanceDto } from './dto/update-advance.dto';
import { AdvanceFilterDto } from './dto/advance-filter.dto';
import { AdvanceStatus, Prisma } from '@prisma/client';
import { responseMessage } from '@/utils';
import dayjs from 'dayjs';
import { ResponseEmployeetDto } from '@/modules/employee/dto/resource-employee.dto';
import { REQUEST } from '@nestjs/core';

@Injectable({ scope: Scope.REQUEST })
export class AdvancesService {
  constructor(@Inject(REQUEST) private readonly request: Request & {
    user: { orgId: string; sub: string }
  }, private prisma: PrismaService) {
  } // 依赖注入PrismaService

  async create(createAdvanceDto: Prisma.AdvanceUncheckedCreateInput) {
    try {
      // 检查员工是否存在
      const employee = await this.prisma.employee.findUnique({
        where: { id: createAdvanceDto.employeeId },
      });
      const user = this.request.user as { orgId: string, sub: string }; // 根据你的 JWT 实际结构断言类型
      if (!employee) {
        throw new NotFoundException(`Employee with ID ${createAdvanceDto.employeeId} not found.`);
      }
      if (createAdvanceDto.promisedRepayDate) {
        createAdvanceDto.promisedRepayDate = dayjs(createAdvanceDto.promisedRepayDate).toDate();
      }
      if (createAdvanceDto.advanceDate) {
        createAdvanceDto.advanceDate = dayjs(createAdvanceDto.advanceDate).toDate();
      }
      const existingPendingAdvance = await this.prisma.advance.findFirst({
        where: {
          employeeId: createAdvanceDto.employeeId, // 你要检查的员工ID
          status: 'PENDING', // 或你的 AdvanceStatus 枚举中代表“未还完”的值
        },
      });

      if (existingPendingAdvance) {
        return responseMessage(null, '该员工已存在未还清的借支记录，无法创建新的借支或更改状态至“待还款”。', -1);
      }
      const result = await this.prisma.advance.create({
        data: {
          ...createAdvanceDto,
          orgId: user.orgId,
          status: AdvanceStatus.PENDING, // 默认状态为未还款
          repaidAmount: 0, // 默认已还金额为0
        },
      });

      console.log(result);
      return responseMessage(result);
    } catch (error: any) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        // 判断是否为唯一性约束失败错误
        if (error.code === 'P2002') {
          // 检查违反唯一性约束的字段
          if (error.meta?.target && (error.meta?.target as string[] || []).includes('employeeId')) {
            return responseMessage(null, '该员工已存在预支记录，无法重复创建。', -1);
          }
        }
      }
    }
  }

  async findAll(filters: AdvanceFilterDto) {
    const { status, employeeId, startDate, endDate, } = filters;
    const where: any = {};
    let take;
    let skip;
    if (filters.pageSize) {
      take = Number(filters.pageSize);
      skip = (Number(filters.page) - 1) * take;
    } else {
      take = 1000;
      skip = 0;
    }
    if (status) where.status = status;
    if (employeeId) where.employeeId = employeeId;
    if (startDate || endDate) {
      where.advanceDate = {};
      if (startDate) where.advanceDate.gte = new Date(startDate);
      if (endDate) where.advanceDate.lte = new Date(endDate);
    }
    const reults = await this.prisma.advance.findMany({
      where,
      include: {
        employee: true, // 包含关联的员工信息
      },
      orderBy: {
        advanceDate: 'desc', // 按借支日期降序排列
      },
    });
    const records = reults.map(advance => {
      return {
        ...advance,
        employeeName: advance.employee?.name, // 使用可选链操作符以防 employee 为 null
        employeePhone: advance.employee?.phone,
        // 如果你不再需要完整的 employee 对象，可以在这里删除它
        // 删除 employee 对象
        employee: undefined,
      };
    });
    console.log(records);
    const total = await this.prisma.advance.count({ where });
    return responseMessage<CommonType.PageResponse<ResponseEmployeetDto>>({
      records,
      total,
      current: Number(filters.page || 0),
      size: take,
    });
  }

  async findOne(id: string) {
    const advance = await this.prisma.advance.findUnique({
      where: { id },
      include: { employee: true },
    });
    if (!advance) {
      throw new NotFoundException(`Advance record with ID ${id} not found.`);
    }
    return responseMessage(advance);
  }

  async update(id: string, updateAdvanceDto: UpdateAdvanceDto) {
    // 检查记录是否存在
    await this.findOne(id);
    // if(!updateAdvanceDto.repaidAmount) {
    //   updateAdvanceDto.repaidAmount = updateAdvanceDto.amount;
    // }
    // 业务逻辑：如果更新已还金额，可能需要自动更新状态
    // if (updateAdvanceDto.repaidAmount !== undefined) {
    const advance = await this.findOne(id);
    console.log(advance);
    const newRepaidAmount = advance.data.amount;
    updateAdvanceDto.repaidAmount = newRepaidAmount;
    let newStatus = advance?.data?.status;

    if (newRepaidAmount >= advance?.data?.amount) {
      newStatus = AdvanceStatus.COMPLETED;
    } else if (newRepaidAmount > 0) {
      newStatus = AdvanceStatus.PARTIAL;
    } else {
      newStatus = AdvanceStatus.PENDING;
    }
    // 检查是否逾期
    const now = new Date();
    if (advance?.data?.promisedRepayDate && now > advance?.data?.promisedRepayDate && newStatus !== AdvanceStatus.COMPLETED) {
      newStatus = AdvanceStatus.OVERDUE;
    }

    updateAdvanceDto.status = newStatus;
    // }
    const reult = await this.prisma.advance.update({
      where: { id },
      data: updateAdvanceDto,
      include: { employee: true },
    });
    return responseMessage(reult);
  }

  async remove(id: string) {
    // 检查记录是否存在
    await this.findOne(id);
    return this.prisma.advance.delete({
      where: { id },
    });
  }

  // 可能的其他业务方法，如根据员工ID查询其所有借支
  async findByEmployeeId(employeeId: string) {
    return this.prisma.advance.findMany({
      where: { employeeId },
      include: { employee: true },
      orderBy: { advanceDate: 'desc' },
    });
  }
}