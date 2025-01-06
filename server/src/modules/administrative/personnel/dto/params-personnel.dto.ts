import { ApiProperty } from '@nestjs/swagger';
import { PaginatingDTO } from '@/dto/params.dto';

export class ParamsPersonnelDto extends PaginatingDTO {
  /************** *id* **************/
  @ApiProperty({
    type: Number,
    description: '详情id',
  })
  id?: number;
  /************** *名称* **************/
  @ApiProperty({
    type: String,
    description: '名称',
  })
  name?: string;
  /************** *性别* **************/
  @ApiProperty({
    type: Number,
    description: '性别',
  })
  gender?: number;
  /************** *年龄* **************/
  @ApiProperty({
    type: String,
    description: '年龄',
  })
  age?: number;
  /************** *身份证号* **************/
  @ApiProperty({
    type: String,
    description: '身份证号',
  })
  id_number?: string;
  /************** *手机号* **************/
  @ApiProperty({
    type: String,
    description: '手机号',
  })
  phone?: string;
  /************** *银行卡号* **************/
  @ApiProperty({
    type: String,
    description:'银行卡号'
  })
  bank_card?: string;
  /************** *价格* **************/
  @ApiProperty({
    type: String,
    description: '价格',
  })
  price?: string;
  /************** *删除标记* **************/
  @ApiProperty({
    type: String,
    description: '删除标记',
    default : '1',
    enum: ['1', '2'],
    required: true,
  })
  is_del?: string;

}