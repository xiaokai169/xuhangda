import { ApiProperty, PartialType } from '@nestjs/swagger';
import { CreateCompanyDto } from './Create-company.dto';

export class UpdateCompanyDto extends PartialType(CreateCompanyDto) {
  @ApiProperty(
    {
      type: String,
      description: 'id',
      required: false,
    },
  )
  id: string;
}
