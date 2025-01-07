import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty } from 'class-validator';
import { PaginatingDTO } from '@/dto/params.dto';

export class ParamsDictionaryDto extends PaginatingDTO{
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

}
