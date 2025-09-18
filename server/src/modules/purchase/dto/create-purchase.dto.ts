import {
  IsString,
  IsOptional,
  IsNumber,
  IsDate,
  IsDecimal,
  IsUUID,
  IsPositive,
  MaxLength,
  MinLength,
  IsNotEmpty,
} from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'; // 如果使用 Swagger

export class CreatePurchaseDto {
  @ApiProperty({ description: '采购名称，最大长度50字符', maxLength: 50 })
  @IsString()
  @MaxLength(50)
  @IsNotEmpty()
  name: string;

  @ApiPropertyOptional({ description: '单位，最大长度50字符', maxLength: 50 })
  @IsOptional()
  @IsString()
  @MaxLength(50)
  unit?: string;

  @ApiProperty({ description: '采购日期' })
  @IsDate()
  @Type(() => Date) // 确保日期类型转换
  purchase_date: Date;

  @ApiPropertyOptional({ description: '采购数量' })
  @IsOptional()
  @IsString() // 数量可能包含单位，故用字符串
  quantity?: string;

  @ApiPropertyOptional({ description: '单价，小数点后最多2位', example: 99.99 })
  @IsOptional()
  @IsNumber({ maxDecimalPlaces: 2 }) // 或使用 @IsDecimal({ decimal_digits: '2' }) 如果库支持
  @IsPositive()
  price?: number ; // 或 string，若需精确小数处理；Prisma Decimal 在 TS 中通常为 string 或 number

  @ApiProperty({ description: '采购金额，小数点后最多2位', example: 199.98 })
  @IsNumber({ maxDecimalPlaces: 2 })
  @IsPositive()
  amount: number | string; // 或 string

  @ApiPropertyOptional({ description: '厂家，最大长度50字符', maxLength: 50 })
  @IsOptional()
  @IsString()
  @MaxLength(50)
  manufacturer?: string;

  @ApiPropertyOptional({ description: '备注，最大长度200字符', maxLength: 200 })
  @IsOptional()
  @IsString()
  @MaxLength(200)
  remarks?: string;
  // 在用户信息中取
  // @ApiProperty({ description: '所属组织ID' })
  // @IsString()
  // @IsUUID() // 假设 orgId 是 UUID 格式
  // orgId: string;

  @ApiPropertyOptional({ description: '关联项目ID' })
  @IsOptional()
  @IsString()
  @IsUUID() // 假设 projectId 是 UUID 格式
  projectId?: string;
}