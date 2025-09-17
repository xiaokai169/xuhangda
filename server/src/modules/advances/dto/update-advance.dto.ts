// src/advances/dto/update-advance.dto.ts
import { PartialType } from '@nestjs/mapped-types';
import { CreateAdvanceDto } from './create-advance.dto';
import { IsNumber, IsOptional, IsEnum } from 'class-validator';
import { AdvanceStatus } from '@prisma/client';

export class UpdateAdvanceDto extends PartialType(CreateAdvanceDto) {
  // @IsOptional()
  // @IsNumber()
  repaidAmount?: number;

  @IsOptional()
  @IsEnum(AdvanceStatus)
  status?: AdvanceStatus;
}