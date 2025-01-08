import { PartialType } from '@nestjs/swagger';
import { CreateCompanyDto } from './Create-company.dto';

export class UpdateCompanyDto extends PartialType(CreateCompanyDto) {}
