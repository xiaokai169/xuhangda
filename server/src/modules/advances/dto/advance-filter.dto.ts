// src/advances/dto/advance-filter.dto.ts
import { IsOptional, IsEnum, IsDateString, IsString } from 'class-validator';
import { AdvanceStatus } from '@prisma/client';
import { Transform } from 'class-transformer';
// import { toArray } from 'class-transformer'; // 一个简单的辅助函数，可能需要自己实现

export class AdvanceFilterDto {
  @IsOptional()
  @IsEnum(AdvanceStatus)
  status?: AdvanceStatus;

  @IsOptional()
  @IsString()
  employeeId?: string;

  @IsOptional()
  @IsDateString()
  startDate?: string; // 用于根据借支日期范围查询

  @IsOptional()
  @IsDateString()
  endDate?: string;
}