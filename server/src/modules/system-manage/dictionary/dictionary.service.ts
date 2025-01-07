import { Injectable } from '@nestjs/common';
import { CreateDictionaryDto } from './dto/create-dictionary.dto';
import { UpdateDictionaryDto } from './dto/update-dictionary.dto';
import { ParamsDictionaryDto } from './dto/params-dictionary.dto';
import { PrismaService } from '@/modules/prisma/prisma.service';
import { Dictionary } from '@/modules/system-manage/dictionary/entities/dictionary.entity';
import { responseMessage } from '@/utils';
import { RESPONSE_MSG } from '@/enums';

@Injectable()
export class DictionaryService {
  constructor(private readonly prisma: PrismaService ) {}
 async create(params: CreateDictionaryDto) {
    try {
      const result = await this.prisma.dictionary.create({
        data: params,
      });
      return responseMessage<Dictionary>(result);
    } catch (error) {
      // 判断是否违反 postgresql 唯一性约束
      if (error.code === 'P2002') {
        return responseMessage(null, '类型名称或者编码已经存在!', -1);
      }
      return responseMessage(error, RESPONSE_MSG.ERROR, -1);
    }

  }

  async findAll(params: ParamsDictionaryDto) {
    const where = {}; // 查询参数
    // 模糊查询
    if (params.name) {
      where['name'] = { contains: params.name };
    }
    if (params.code) {
      where['code'] = { contains: params.code };
    }
    if (params.is_enabled) {
      where['is_enabled'] = { equals: params.is_enabled };
    }
    if (params.type) {
      where['type'] = { equals: params.type };
    }
    const take = Number(params.size);
    const skip = ((Number(params.current) - 1) * take);
    const records = await this.prisma.dictionaryType.findMany({
      skip: params.size ? skip : undefined,
      take: take ? take : undefined,
      where,
      orderBy: [
        { createdAt: 'desc' }, // 如果sort相同，再按照createdAt字段降序
      ],
    });
    // 总条数
    const total = await this.prisma.dictionary.count({ where });
    return responseMessage<CommonType.PageResponse<Dictionary>>({
      records,
      total,
      current: Number(params.current),
      size: take,
    });
  }

  findOne(id: number) {
    return `This action returns a #${id} dictionary`;
  }

  update(id: number, updateDictionaryDto: UpdateDictionaryDto) {
    return `This action updates a #${id} dictionary`;
  }

  remove(id: number) {
    return `This action removes a #${id} dictionary`;
  }
}
