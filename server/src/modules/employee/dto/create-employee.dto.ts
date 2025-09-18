// create-employee.dto.ts
import {
  IsString,
  IsNotEmpty,
  IsInt,
  IsPositive,
  IsOptional,
  IsDecimal,
  MaxLength,
  Min,
  Max,
  IsNumberString,
  IsIn
} from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateEmployeeDto {
  @ApiProperty({ description: '员工姓名' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ description: '身份证号', example: '110101199001011234' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(18)
  idNumber: string;

  @ApiProperty({ description: '年龄', example: 30 })
  @IsInt()
  @Min(16, { message: '年龄必须大于16' })
  @Max(70, { message: '年龄必须小于70' })
  age: number;

  @ApiProperty({ description: '性别', example: '男' })
  @IsString()
  @IsNotEmpty()
  gender: string;

  @ApiProperty({ description: '地址' })
  @IsString()
  @IsNotEmpty()
  address: string;

  @ApiProperty({ description: '档案编号' })
  @IsString()
  @IsNotEmpty()
  archiveNumber: string;

  @ApiPropertyOptional({ description: '劳务合同编号', nullable: true })
  @IsString()
  @IsOptional()
  serviceContractNumber?: string;

  @ApiProperty({ description: '手机号', example: '13800138000' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(11)
  phone: string;

  @ApiPropertyOptional({ description: '薪资价格', nullable: true })
  @IsDecimal({ decimal_digits: '2' })
  @IsOptional()
  price?: number;

  @ApiPropertyOptional({ description: '入职日期', example: '2023-01-01', nullable: true })
  @IsString()
  @IsOptional()
  @MaxLength(50)
  entryDate?: string;

  @ApiPropertyOptional({ description: '离职日期', example: '2023-12-31', nullable: true })
  @IsString()
  @IsOptional()
  @MaxLength(50)
  exitDate?: string;

  @ApiPropertyOptional({ description: '备注', nullable: true })
  @IsString()
  @IsOptional()
  remarks?: string;

  @ApiPropertyOptional({ description: '银行卡号', nullable: true })
  @IsString()
  @IsOptional()
  @MaxLength(50)
  bankCard?: string;

  @ApiPropertyOptional({ description: '合同编号', nullable: true })
  @IsString()
  @IsOptional()
  @MaxLength(50)
  contractCode?: string;

  @ApiPropertyOptional({ description: '开户行', nullable: true })
  @IsString()
  @IsOptional()
  @MaxLength(100)
  opening_bank?: string;

  @ApiProperty({ description: '所属组织ID', example: 'org_001' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  orgId: string;

  @ApiProperty({ description: '工种代码', example: 'position_001' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(30)
  positionCode: string;

  @ApiProperty({ description: '员工状态字典代码', example: 'status_active' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(30)
  employeeStatus: string;

  @ApiPropertyOptional({ description: '员工类别字典代码', example: 'category_full_time', nullable: true })
  @IsString()
  @IsOptional()
  @MaxLength(30)
  employeeCategory?: string;
}