// src/purchase/dto/create-purchase.dto.ts
import {
  IsString, IsDecimal, IsOptional, IsDateString, IsEnum
} from 'class-validator';
import { Transform } from 'class-transformer';

export class CreatePurchaseDto {
  // org_id        String
  // name          String        @db.VarChar(50) // 采购名称
  // purchase_date String        @db.VarChar(30) // 采购日期
  // quantity      String // 采购数量
  // price         Decimal       @db.Decimal(10, 2) // 单价
  // amount        Decimal       @db.Decimal(10, 2) // 采购金额
  // manufacturer  String?       @db.VarChar(50) // 厂家（非必填）
  // remarks       String?       @db.VarChar(200) // 备注
  @IsString()
  purchase_date: string; // 格式如 "YYYY-MM-DD"

  @IsString()
  @IsOptional()
  name: string;

  @IsString()
  org_id?: string;
  @IsString()
  price: string;
  @IsString()
  @IsOptional()
  quantity: string;

  @IsString()
  @IsOptional()
  manufacturer?: string;



  @IsDecimal({ decimal_digits: '2' })
  @Transform(({ value }) => parseFloat(value).toFixed(2))
  @IsOptional()
  amount: string;

  @IsString()
  @IsOptional()
  remarks?: string;
}