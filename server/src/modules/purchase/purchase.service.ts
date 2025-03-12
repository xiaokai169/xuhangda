// src/purchase/purchase.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePurchaseDto } from './dto/create-purchase.dto';
import { UpdatePurchaseDto } from './dto/update-purchase.dto';
import { responseMessage } from '@/utils';
import { PurchaseResponseDto } from './dto/purchase-response.dto';

@Injectable()
export class PurchaseService {
  constructor(private prisma: PrismaService) {}

  // 创建采购记录
  async create(createPurchaseDto: CreatePurchaseDto) {
    const result=await this.prisma.purchase.create({
      data: createPurchaseDto,
    });
    return  responseMessage<any>(result)
  }

  // 查询所有采购记录
  async findAll() {
  const records=await  this.prisma.purchase.findMany();
    return responseMessage<PurchaseResponseDto>(({
      records,
    }))
  }

  // 根据ID查询单个采购记录
  async findOne(id: string) {
    const purchase = await this.prisma.purchase.findUnique({
      where: { id },
    });
    if (!purchase) {
      throw new NotFoundException(`Purchase with ID ${id} not found`);
    }
    return purchase;
  }

  // 更新采购记录
  async update(id: string, updatePurchaseDto: UpdatePurchaseDto) {
   const flag = await this.findOne(id); // 确认记录存在
    if (!flag) {
      return responseMessage(null, 'id不存在', -1);
    }
    const {name,amount,manufacturer,purchase_date,quantity,remarks} = updatePurchaseDto;
    const result =await this.prisma.purchase.update({
      where: { id },
      data:{name,amount,manufacturer,purchase_date,quantity,remarks},
    });
    return responseMessage<PurchaseResponseDto>(result)
  }

  // 删除采购记录
  async remove(id: string) {
  const flag = await this.findOne(id); // 确认记录存
    if (!flag) {
      return responseMessage(null, 'id不存在', -1);
    }
    const result = await this.prisma.purchase.delete({
      where: { id },
    });
    return responseMessage<PurchaseResponseDto>(result)
  }
}