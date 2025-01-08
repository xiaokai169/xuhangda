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
  type: string;

  @ApiProperty({
    type: String,
    description: '字典编码',
    required: true,
  })
  @IsNotEmpty()
  code: string;

  @ApiProperty({
    type: String,
    description: '字典排序',
    required: false,
  })
  sort: string;

  @ApiProperty({
    type: String,
    description: '字典状态',
    required: false,
  })
  is_enabled: string;

}
