// src/advances/dto/create-advance.dto.ts
import { IsString, IsNumber, IsDateString, IsOptional, IsEnum } from 'class-validator';
import { AdvanceStatus } from '@prisma/client'; // 从Prisma客户端导入枚举

export class CreateAdvanceDto {
  @IsString()
  employeeId: string; // 关联的员工ID

  @IsNumber()
  amount: number;

  @IsString()
  purpose: string;

  @IsOptional()
  @IsDateString()
  promisedRepayDate?: string; // 可选，约定还款日期

  // 状态通常由系统自动设置，创建时一般不需要传
}