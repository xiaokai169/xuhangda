import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty } from 'class-validator';

export class CreateDictionaryTypeDto {
  @ApiProperty(
    {
      type: String,
      description: '类型名称',
      required: true,
    },
  )
  @IsNotEmpty()
  name: string;

  @ApiProperty({
    type: String,
    description: '类型编码',
    required: true,
  })
  @IsNotEmpty()
  code: string;

  @ApiProperty({
    type: String,
    description: '排序',
    required: true,
  })
  @IsNotEmpty()
  sort: string;

  @ApiProperty({
    type: String,
    description: '删除标记',
    required: false,
  })
  is_del: string;

  @ApiProperty({
    type: String,
    description: '字典状态',
    required: false,
  })
  is_enabled: string;

}
