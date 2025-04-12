import { PartialType } from '@nestjs/swagger';
import { CreateSalarySheetDto } from './create-salary-sheet.dto';

export class UpdateSalarySheetDto extends PartialType(CreateSalarySheetDto) {}
