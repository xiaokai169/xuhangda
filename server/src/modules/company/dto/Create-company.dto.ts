import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty } from 'class-validator';

export class CreateCompanyDto {
  @ApiProperty(
    {
      type: String,
      description: '公司名称',
      required: true,
    },
  )
  @IsNotEmpty()
  company_name: string;

  @ApiProperty(
    {
      type: String,
      description: '公司地址',
      required: false,
    },
  )
  company_address: string;
  @ApiProperty(
    {
      type: String,
      description: '联系电话',
      required: true,
    },
  )
  @IsNotEmpty()
  contact_number: string;
  @ApiProperty({
    type: String,
    description: '附件',
    required: true,
  })
  @IsNotEmpty()
  file_path: string;
}
