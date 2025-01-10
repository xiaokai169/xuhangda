import { Injectable } from '@nestjs/common';
import { CreateCompanyDto } from './dto/Create-company.dto';
import { UpdateCompanyDto } from './dto/Update-company.dto';
import { ResponseCompanyDto } from './dto/Response-company.dto';
import { PrismaService } from '@/modules/prisma/prisma.service';
import { responseMessage } from '@/utils';
import { RESPONSE_MSG } from '@/enums';

@Injectable()
export class CompanyService {
  constructor(private readonly prisma: PrismaService) {
  }

 async create(body: CreateCompanyDto) {
    const {
      company_name,
      company_address,
      contact_number
    } = body;
    try {
      const result = await this.prisma.company.create({
        data: {
          company_name,
          company_address,
          contact_number
        },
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

  async findAll() {
    const records =await this.prisma.company.findMany({
      orderBy: [
        { createdAt: 'desc' }, // 如果sort相同，再按照createdAt字段降序
      ],
    });
    return responseMessage<CommonType.PageResponse<ResponseCompanyDto>>({
      records,
    });
  }

  findOne(id: string) {
    return `This action returns a #${id} company`;
  }

  async update(id: string, body: UpdateCompanyDto) {
    try {
      const result =await this.prisma.company.update({
        where: { id },
        data:body,
      });
      return responseMessage<ResponseCompanyDto>(result);
    } catch (error) {
      return responseMessage(error, RESPONSE_MSG.ERROR, -1);
    }
  }

  async remove(id: string) {
    try {
      const result =await this.prisma.company.delete({
        where: { id },
      });
      return responseMessage(result);

    }catch (error) {
      return responseMessage(error, RESPONSE_MSG.ERROR, -1);
    }

  }
}
