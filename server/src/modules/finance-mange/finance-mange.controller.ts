import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { FinanceMangeService } from './finance-mange.service';
import { CreateFinanceMangeDto } from './dto/create-finance-mange.dto';
import { UpdateFinanceMangeDto } from './dto/update-finance-mange.dto';

@Controller('finance-mange')
export class FinanceMangeController {
  constructor(private readonly financeMangeService: FinanceMangeService) {}

  @Post()
  create(@Body() createFinanceMangeDto: CreateFinanceMangeDto) {
    return this.financeMangeService.create(createFinanceMangeDto);
  }

  @Get()
  findAll() {
    return this.financeMangeService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.financeMangeService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateFinanceMangeDto: UpdateFinanceMangeDto) {
    return this.financeMangeService.update(+id, updateFinanceMangeDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.financeMangeService.remove(+id);
  }
}
