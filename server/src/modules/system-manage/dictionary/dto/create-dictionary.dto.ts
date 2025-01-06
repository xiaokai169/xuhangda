import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty } from 'class-validator';

export class CreateDictionaryDto {
  @ApiProperty(
    {
      type: String,
      description: '字典名称',
      required: true,
    }
  )
  @IsNotEmpty()
  name: string;
  @ApiProperty({
    type: String,
    description: '字典类型',
    required: true,
  })
  @IsNotEmpty()
  dict_type: string;
  @ApiProperty({
    type: String,
    description: '字典值',
    required: true,
  })
  @IsNotEmpty()
  dict_value: string;
  @ApiProperty({
    type: Number,
    description: '字典排序',
    required: false,
  })
  dict_sort: number;
  @ApiProperty({
    type: Number,
    description: '字典状态',
    required: false,
  })
  is_enabled: number;

}
