// src/purchase/dto/purchase-response.dto.ts
import {
  IsString, IsDecimal, IsDateString
} from 'class-validator';

export class PurchaseResponseDto {
  id: string;

  project_id?: string;

  company_id?: string;

  remarks?: string;

  createdAt: Date;

  updatedAt: Date;
}