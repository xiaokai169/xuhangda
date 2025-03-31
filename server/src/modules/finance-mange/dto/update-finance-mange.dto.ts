import { PartialType } from '@nestjs/swagger';
import { CreateFinanceMangeDto } from './create-finance-mange.dto';

export class UpdateFinanceMangeDto extends PartialType(CreateFinanceMangeDto) {}
