import { Module } from '@nestjs/common';
import { FinanceMangeService } from './finance-mange.service';
import { FinanceMangeController } from './finance-mange.controller';

@Module({
  controllers: [FinanceMangeController],
  providers: [FinanceMangeService],
})
export class FinanceMangeModule {}
