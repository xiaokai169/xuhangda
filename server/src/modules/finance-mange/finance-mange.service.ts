import { Injectable } from '@nestjs/common';
import { CreateFinanceMangeDto } from './dto/create-finance-mange.dto';
import { UpdateFinanceMangeDto } from './dto/update-finance-mange.dto';

@Injectable()
export class FinanceMangeService {
  create(createFinanceMangeDto: CreateFinanceMangeDto) {
    return 'This action adds a new financeMange';
  }

  findAll() {
    return `This action returns all financeMange`;
  }

  findOne(id: number) {
    return `This action returns a #${id} financeMange`;
  }

  update(id: number, updateFinanceMangeDto: UpdateFinanceMangeDto) {
    return `This action updates a #${id} financeMange`;
  }

  remove(id: number) {
    return `This action removes a #${id} financeMange`;
  }
}
