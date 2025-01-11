import { PartialType } from '@nestjs/mapped-types';
import { CreateDictionaryDto } from './create-dictionary.dto';
import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty } from 'class-validator';

export class UpdateDictionaryDto extends PartialType(CreateDictionaryDto) {
  @ApiProperty({
    description: '字典id',
    required: true,
  })
  @IsNotEmpty()
  id: string;
}
