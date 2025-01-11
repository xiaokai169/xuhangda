import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsNotEmpty, Min } from 'class-validator';
import { PaginatingDTO } from '@/dto/params.dto';
import { Transform } from 'class-transformer';

export class ParamsDictionaryDto {
  @ApiProperty(
    {
      type: String,
      description: '字典名称',
      required: false,
    }
  )
  name: string;

  @ApiProperty({
    type: String,
    description: '字典类型',
    required: false,
  })
  type: string;

  @ApiProperty({
    type: String,
    description: '字典编码',
    required: false,
  })
  code: string;

  @ApiProperty({
    type: Number,
    description: '字典状态',
    required: false,
  })
  is_enabled: number;
  @ApiProperty({
    type: Number,
    description: '当前页码',
    required: false,
    default: 1,
  })
  current: number;

  @ApiProperty({
    type: Number,
    description: '当前页条数',
    default: 10,
    required: false,
  })
  size: number;
}
