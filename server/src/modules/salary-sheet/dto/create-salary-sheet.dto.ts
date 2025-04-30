import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class CreateSalarySheetDto {
  // salaryMonth: string
  // withhold: Decimal | DecimalJsLike | number | string
  // paymentOnBehalf: Decimal | DecimalJsLike | number | string
  // obtain: Decimal | DecimalJsLike | number | string
  // shouldPay: Decimal | DecimalJsLike | number | string
  // actualPay: Decimal | DecimalJsLike | number | string
  @IsString()
  @IsNotEmpty()
  employee_id: string;
  shouldPay:number;

  actualPay:number;

  @IsString()
  @IsNotEmpty()
  salaryMonth:string;
  withhold?:number;
  paymentOnBehalf?:number;
  obtain?:number;

}
