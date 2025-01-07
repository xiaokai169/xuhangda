import { Injectable } from '@nestjs/common';
import { CreateDictionaryTypeDto } from './dto/create-dictionary-type.dto';
import { UpdateDictionaryTypeDto } from './dto/update-dictionary-type.dto';
import { ParamsDictionaryTypeDto } from './dto/params-dictionary-type.dto';
import { PrismaService } from '@/modules/prisma/prisma.service';
import { responseMessage } from '@/utils';
import type { DictionaryType  } from '@prisma/client';
import { RESPONSE_MSG } from '@/enums';

@Injectable()
export class DictionaryTypeService {
  constructor(private readonly prisma: PrismaService) {
  }

  async create(param: CreateDictionaryTypeDto) {
    try {
      const result = await this.prisma.dictionaryType.create({
        data: param,
      });
      return responseMessage<DictionaryType>(result);
    } catch (error) {
      // 判断是否违反 postgresql 唯一性约束
      if (error.code === 'P2002') {
        return responseMessage(null, '类型名称或者编码已经存在!', -1);
      }
      return responseMessage(error, RESPONSE_MSG.ERROR, -1);
    }
  }

  async findAll({ name, code,is_enabled, current, size }: ParamsDictionaryTypeDto) {
    const where = {}; // 查询参数
    // 模糊查询
    if (name) {
      where['name'] = { contains: name };
    }
    if (code) {
      where['code'] = { contains: code };
    }
    if (is_enabled) {
      where['is_enabled'] = { equals: is_enabled };
    }
    const take = Number(size);
    const skip = ((Number(current) - 1) * take);
    const records = await this.prisma.dictionaryType.findMany({
      skip: size ? skip : undefined,
      take: take ? take : undefined,
      where,
      orderBy: [
        { createdAt: 'desc' }, // 如果sort相同，再按照createdAt字段降序
      ],
    });
    // 总条数
    const total = await this.prisma.dictionaryType.count({ where });
    return responseMessage<CommonType.PageResponse<DictionaryType>>({
      records,
      total,
      current: Number(current),
      size: take,
    });
  }

  async findOne(id: number) {
    try {
      const result = await this.prisma.dictionaryType.findUnique({
        where: { id },
      });

      return responseMessage<DictionaryType>(result);
    } catch (error) {
      return responseMessage(error, RESPONSE_MSG.ERROR, -1);
    }
  }

  async update(id: number, body: UpdateDictionaryTypeDto) {
    try {
      // if(body.is_enabled === false) {
      // //   // 判断是否有字典
      //  const dictionary =await this.prisma.dictionary.findFirst({
      //    where: {dyct_type:id,is_enabled: true },
      //  });
      //  if (dictionary) {
      //    return responseMessage(null, '类型已启用,请先禁用在删除!', -1);
      //  }
      // }
      console.log(id,'----------------');
      const result =await this.prisma.dictionaryType.update({
        where: { id },
        data:body,
      });
      return responseMessage<DictionaryType>(result);
    } catch (error) {
      return responseMessage(error, RESPONSE_MSG.ERROR, -1);
    }
  }

  async remove(id: number) {
   try {
     // 判断是否存在
     const dictionaryType =await this.prisma.dictionaryType.findUnique({
       where: { id },
     });
     if (!dictionaryType) {
       return responseMessage(null, '类型不存在!', -1);
     }
     // 判断是否有字典
     const dictionary =await this.prisma.dictionaryType.findFirst({
       where: {id,is_enabled: '1' },
     });
     if (dictionary) {
       return responseMessage(null, '类型已启用,请先禁用在删除!', -1);
     }

     // 删除
     const result =await this.prisma.dictionaryType.delete({
       where: { id ,is_enabled: '2'},
     });
     return responseMessage<DictionaryType>(result);
   } catch (error) {
     console.log(error);
     return responseMessage(error, RESPONSE_MSG.ERROR, -1);
   }
  }
}
