import { Injectable } from '@nestjs/common';
import { CreatePersonnelDto } from './dto/create-personnel.dto';
import { UpdatePersonnelDto } from './dto/update-personnel.dto';
import { ParamsPersonnelDto } from './dto/params-personnel.dto';
import { PrismaService } from '@/modules/prisma/prisma.service';
import type { oa_person_info } from '@prisma/client';
import { omit, responseMessage } from '@/utils';
import { AuthService } from '@/modules/auth/auth.service';
import { RESPONSE_MSG } from '@/enums';

@Injectable()
export class PersonnelService {
  constructor(
    private prisma: PrismaService,
    private authService: AuthService,
  ) {
  }

  async create(body: CreatePersonnelDto) {
    try {
      const result = await this.prisma.oa_person_info.create({
        data: {
          ...body,
          is_del: '1',
        } as any,
      });
      return responseMessage<oa_person_info>(result);
    } catch (error) {
      if (error.code === 'P2002') {
        return responseMessage(null, '银行卡、身份证、手机号已存在!', -1);
      }
      return responseMessage(error, RESPONSE_MSG.ERROR, -1);
    }
  }

  async findAll({ name, age, gender, phone, is_del, id_number, price, bank_card, size, current }: ParamsPersonnelDto) {
    // 分页处理，这里获取到的分页是字符串，需要转换成整数
    const take = Number(size);
    const skip = (Number(current) - 1) * take;
    // 条件判断
    const where = {}; // 查询参数
    if (is_del) {
      where['is_del'] = { equals: is_del };
    } else {
      where['is_del'] = { equals: '1' };
    }
    if (name) {
      where['name'] = { contains: name };
    }
    if (age) {
      where['age'] = { equals: age };
    }
    if (gender) {
      where['gender'] = { equals: gender };
    }
    if (phone) {
      where['phone'] = { equals: phone };
    }
    if (id_number) {
      where['id_number'] = { equals: id_number };
    }
    if (price) {
      where['price'] = { equals: price };
    }
    if (bank_card) {
      where['bank_card'] = { equals: bank_card };
    }
    const records = await this.prisma.oa_person_info.findMany({
      skip,
      take,
      where,
      orderBy: [
        { name: 'desc' },
        { create_at: 'desc' }, // 如果sort相同，再按照createdAt字段降序
      ],
    });
    // 总条数
    const total = await this.prisma.oa_person_info.count({ where });
    return responseMessage<CommonType.PageResponse<oa_person_info>>({
      records,
      total,
      current: Number(current),
      size: take,
    });
  }

  async findOne(id: number) {
    try{
      const result =await this.prisma.oa_person_info.findUnique({
        where: {
          id,
        },
      });
      return responseMessage<oa_person_info>(result);
    }catch(error){
      return responseMessage(error, RESPONSE_MSG.ERROR, -1);

    }
  }

  async update(id: number, body: UpdatePersonnelDto) {
    try {
      const result = await this.prisma.oa_person_info.update({
        where: { id },
        data: {
          ...body,
        } as any,
      });
      return responseMessage<oa_person_info>(result);
    } catch (error) {
      if (error.code === 'P2002') {
        return responseMessage(null, '银行卡、身份证、手机号已存在!', -1);
      }
      return responseMessage(error, RESPONSE_MSG.ERROR, -1);
    }
  }

  async remove(id: number) {
    const result =await this.prisma.oa_person_info.update({
      where: {
        id,
      },
      data: {
        is_del: '2',
      },
    });
    return responseMessage<oa_person_info>(result);
  }
}
