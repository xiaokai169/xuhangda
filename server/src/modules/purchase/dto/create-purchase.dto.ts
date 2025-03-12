// src/purchase/dto/create-purchase.dto.ts
import {
  IsString, IsDecimal, IsOptional, IsDateString, IsEnum
} from 'class-validator';
import { Transform } from 'class-transformer';

export class CreatePurchaseDto {
  @IsString()
  purchase_date: string; // 格式如 "YYYY-MM-DD"

  @IsString()
  @IsOptional()
  name: string;

  @IsString()
  @IsOptional()
  quantity: string;

  @IsString()
  @IsOptional()
  manufacturer?: string;

  @IsString()
  @IsOptional()
  company_id?: string;

  @IsDecimal({ decimal_digits: '2' })
  @Transform(({ value }) => parseFloat(value).toFixed(2))
  @IsOptional()
  amount: string;

  @IsString()
  @IsOptional()
  remarks?: string;
}