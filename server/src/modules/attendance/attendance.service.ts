import { Injectable } from '@nestjs/common';
import { CreateAttendanceDto } from './dto/create-attendance.dto';
import { UpdateAttendanceDto } from './dto/update-attendance.dto';
import { PrismaService } from '@/modules/prisma/prisma.service';
import type { OAAttendance } from '@prisma/client';
import { responseMessage } from '@/utils';
import { RESPONSE_MSG } from '@/enums';

@Injectable()
export class AttendanceService {
  constructor(
    private prisma: PrismaService,
    // private authService: AuthService,
  ) {
  }

  async create(body: CreateAttendanceDto) {
    try {
      const result = await this.prisma.oAAttendance.create({
        data: {
          ...body,
        } as any,
      });
      return responseMessage<OAAttendance>(result);
    } catch (error) {
      if (error.code === 'P2002') {
        return responseMessage(null, '银行卡、身份证、手机号已存在!', -1);
      }
      return responseMessage(error, RESPONSE_MSG.ERROR, -1);
    }
  }


  findAll() {
    return `This action returns all attendance`;
  }

  findOne(id: number) {
    return `This action returns a #${id} attendance`;
  }

  update(id: number, updateAttendanceDto: UpdateAttendanceDto) {
    return `This action updates a #${id} attendance`;
  }

  remove(id: number) {
    return `This action removes a #${id} attendance`;
  }
}
