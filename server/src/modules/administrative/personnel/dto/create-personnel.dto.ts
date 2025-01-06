import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty } from 'class-validator';
import { Sex } from '@prisma/client';
import { strict } from 'node:assert';

export class CreatePersonnelDto {
  /************** *人名* ******************/
  @ApiProperty(
    {
      type: String,
      description: '用户名',
      required: true,
    },
  )
  @IsNotEmpty({ message: '用户名必填' })
  name: string;  // 人名
  /************** *性别* ******************/
  @ApiProperty({
    type: Number,
    description: '性别',
  })
  gender: number;

  /************** *年龄* ******************/
  @ApiProperty({
    type: Number,
    description: '年龄',
    required: true,
  })
    // 年龄
  age: number;

  /************** *删除标记* ******************/
  @ApiProperty({
    type: Number,
    description: '删除标记 1 正常 2 删除',
    required: false,
  })
  is_del: number;

  /************** *银行卡* ******************/
  @ApiProperty({
    type: String,
    description: '银行卡',
    required: false,
  })
  bank_card: string;

  /************** *开户行* ******************/
  @ApiProperty({
    type: String,
    description: 'opening_bank',
    required: false,
  })
  opening_bank: string;

  /************** *身份证* ******************/
  @ApiProperty({
    type: String,
    description: '身份证',
    required: true,
  })
  @IsNotEmpty({ message: '身份证必填' })
  id_number: string;

  /************** *手机号* ******************/
  @ApiProperty({
    type: String,
    description: '手机号',
    required: true,
  })
  @IsNotEmpty({ message: '手机号必填' })
  phone: string;

  /************** *地址* ******************/
  @ApiProperty({
    type: String,
    description: '地址',
    required: false,
  })
  address: string;

  /************** *人员单价* ******************/
  @ApiProperty({
    type: String,
    description: '单价',
    required: false,
  })
  price: string;

  /************** *备注* ******************/
  @ApiProperty({
    type: String,
    description: '备注',
    required: false,
  })
  remark: string;
}
