// src/purchase/dto/update-purchase.dto.ts
// src/purchase/dto/update-purchase.dto.ts
import { PartialType } from '@nestjs/mapped-types';
import {IsString, IsDecimal, IsOptional, IsDateString, IsEnum
} from 'class-validator';
import { CreatePurchaseDto } from './create-purchase.dto';
import { Transform } from 'class-transformer';

export class UpdatePurchaseDto extends PartialType(CreatePurchaseDto) {
  @IsString()
  @IsOptional()
  purchase_status?: string;
  projectId?: string;
}