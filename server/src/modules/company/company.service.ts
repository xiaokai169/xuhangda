import { Injectable } from '@nestjs/common';
import { CreateCompanyDto } from './dto/Create-company.dto';
import { UpdateCompanyDto } from './dto/Update-company.dto';
import { PrismaService } from '@/modules/prisma/prisma.service';
import { responseMessage } from '@/utils';
import { RESPONSE_MSG } from '@/enums';

@Injectable()
export class CompanyService {
  constructor(private readonly prisma: PrismaService) {
  }

 async create(body: CreateCompanyDto) {
    try {
      const result = await this.prisma.company.create({
        data: body,
      });
      return responseMessage<CreateCompanyDto>(result);
    } catch (error) {
      // 判断是否违反 postgresql 唯一性约束
      if (error.code === 'P2002') {
        return responseMessage(null, '公司名称已经存在!', -1);
      }
      return responseMessage(error, RESPONSE_MSG.ERROR, -1);
    }
  }

  findAll() {
    return `This action returns all company`;
  }

  findOne(id: number) {
    return `This action returns a #${id} company`;
  }

  update(id: number, updateCompanyDto: UpdateCompanyDto) {
    return `This action updates a #${id} company`;
  }

  remove(id: number) {
    return `This action removes a #${id} company`;
  }
}
