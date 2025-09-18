import { Injectable } from '@nestjs/common';
import { CreateDictionaryDto } from './dto/create-dictionary.dto';
import { UpdateDictionaryDto } from './dto/update-dictionary.dto';
import { ParamsDictionaryDto } from './dto/Params-dictionary.dto';
import { PrismaService } from '@/modules/prisma/prisma.service';
import { Dictionary } from '@/modules/system-manage/dictionary/entities/dictionary.entity';
import { responseMessage } from '@/utils';
import { RESPONSE_MSG } from '@/enums';
import type { DictionaryType } from '@prisma/client';

@Injectable()
export class DictionaryService {
  constructor(private readonly prisma: PrismaService ) {}
 async create(body: CreateDictionaryDto) {
    try {
      const list = await this.prisma.dictionary.findMany({
        where: {
          type: body.type,
        }
      })
      if(list.findIndex(ele=>ele.name === body.name)!==-1) {
        return responseMessage(null, '字典名称已经存在!', -1);
      }
      const result = await this.prisma.dictionary.create({
        data: body,
      });
      return responseMessage<Dictionary>(result);
    } catch (error) {
      // 判断是否违反 postgresql 唯一性约束
      if (error.code === 'P2002') {
        return responseMessage(null, '编码已经存在!', -1);
      }
      return responseMessage(error, RESPONSE_MSG.ERROR, -1);
    }

  }

  async findAll(params: ParamsDictionaryDto) {
    try {
      const where = {}; // 查询参数
      // 模糊查询
      if (params.name) {
        where['name'] = { contains: params.name };
      }
      if (params.code) {
        where['type'] = { equals: params.code };
      }
      if (params.is_enabled) {
        where['is_enabled'] = { equals: params.is_enabled };
      }else {
        where['is_enabled']='1'
      }
      if (params.type) {
        where['type'] = { equals: params.type };
      }
      let take;
      let skip;
      if(params.size) {
        take = Number(params.size);
        skip = ((Number(params.current) - 1) * take);
      }
      const records = await this.prisma.dictionary.findMany({
        skip: params.size ? skip : undefined,
        take: take ? take : undefined,
        where,
        include: {
          dictionaryType: true
        },
        orderBy: [
          { createdAt: 'desc' }, // 如果sort相同，再按照createdAt字段降序
        ],
      });
      records.forEach(item => {
        item['typeName'] = item.dictionaryType.name
      })
      if(params.size) {
        // 总条数
        const total = await this.prisma.dictionary.count({ where });
        return responseMessage<CommonType.PageResponse<Dictionary>>({
          records,
          total,
          current: Number(params.current),
          size: take,
        });
      }else {
        return responseMessage<Dictionary[]>(records);
      }
    }catch (error) {
      return responseMessage(error, RESPONSE_MSG.ERROR, -1);
    }
  }

  findOne(id: string) {
    return `This action returns a #${id} dictionary`;
  }

  async update(id: string, body: UpdateDictionaryDto) {
    try {
      const result =await this.prisma.dictionary.update({
        where: { id },
        data:body,
      });
      return responseMessage<Dictionary>(result);
    } catch (error) {
      return responseMessage(error, RESPONSE_MSG.ERROR, -1);
    }
  }

  async remove(id: string) {
    try {

      // 判断是否有字典
      const dictionary =await this.prisma.dictionary.findFirst({
        where: {id,is_enabled: '1' },
      });
      if (dictionary) {
        return responseMessage(null, '类型已启用,请先禁用在删除!', -1);
      }
      // 删除
      const result =await this.prisma.dictionary.delete({
        where: { id ,is_enabled: '2'},
      });
      return responseMessage<DictionaryType>(result);
    } catch (error) {
      console.log(error);
      return responseMessage(error, RESPONSE_MSG.ERROR, -1);
    }
  }
}
