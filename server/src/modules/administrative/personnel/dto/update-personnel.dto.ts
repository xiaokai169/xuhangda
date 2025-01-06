import { ApiProperty, PartialType } from '@nestjs/swagger';
import { CreatePersonnelDto } from './create-personnel.dto';
import { IsNotEmpty } from 'class-validator';

export class UpdatePersonnelDto extends PartialType(CreatePersonnelDto) {

}
