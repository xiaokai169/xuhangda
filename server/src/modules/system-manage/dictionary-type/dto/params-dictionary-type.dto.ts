import { ApiProperty } from '@nestjs/swagger';

export class ParamsDictionaryTypeDto {
  @ApiProperty(
    {
      type: String,
      description: '类型名称',
      required: false,
    }
  )
  name: string;
  @ApiProperty({
    type: String,
    description: '类型编码',
    required: false,
  })
  code: string;
  @ApiProperty({
    type: String,
    description: '状态',
    required: false,
  })
  is_enabled: string;
  @ApiProperty({
    type: String,
    description: '第几页',
    required: false,
  })
  current: string;
  @ApiProperty({
    type: String,
    description: '每页条数',
    required: false,
  })
  size: string;
}
