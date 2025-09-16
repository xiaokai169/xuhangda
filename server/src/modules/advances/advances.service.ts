// src/advances/advances.service.ts
import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '@/modules/prisma/prisma.service';
import { CreateAdvanceDto } from './dto/create-advance.dto';
import { UpdateAdvanceDto } from './dto/update-advance.dto';
import { AdvanceFilterDto } from './dto/advance-filter.dto';
import { AdvanceStatus, Prisma } from '@prisma/client';
import { responseMessage } from '@/utils';
import dayjs from 'dayjs';
import { ResponseEmployeetDto } from '@/modules/employee/dto/resource-employee.dto';

@Injectable()
export class AdvancesService {
  constructor(private prisma: PrismaService) {
  } // 依赖注入PrismaService

  async create(createAdvanceDto: Prisma.AdvanceUncheckedCreateInput) {
    // 检查员工是否存在
    const employee = await this.prisma.employee.findUnique({
      where: { id: createAdvanceDto.employeeId },
    });
    if (!employee) {
      throw new NotFoundException(`Employee with ID ${createAdvanceDto.employeeId} not found.`);
    }
  if(createAdvanceDto.promisedRepayDate ) {
    createAdvanceDto.promisedRepayDate = dayjs(createAdvanceDto.promisedRepayDate).toDate()
  }
  if(createAdvanceDto.advanceDate) {
    createAdvanceDto.advanceDate = dayjs(createAdvanceDto.advanceDate).toDate()

  }
  const result =   this.prisma.advance.create({
      data: {
        ...createAdvanceDto,
        status: AdvanceStatus.PENDING, // 默认状态为未还款
        repaidAmount: 0, // 默认已还金额为0
      },
    });
   return  responseMessage(result);
  }

  async findAll(filters: AdvanceFilterDto) {
    const { status, employeeId, startDate, endDate } = filters;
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
   const reults =await this.prisma.advance.findMany({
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

    // 业务逻辑：如果更新已还金额，可能需要自动更新状态
    if (updateAdvanceDto.repaidAmount !== undefined) {
      const advance = await this.findOne(id);
      const newRepaidAmount = updateAdvanceDto.repaidAmount;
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
    }

    return this.prisma.advance.update({
      where: { id },
      data: updateAdvanceDto,
      include: { employee: true },
    });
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