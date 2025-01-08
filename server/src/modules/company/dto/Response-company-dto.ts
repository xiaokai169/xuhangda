import { ResponseDto } from '@/dto/response.dto';
import { ApiProperty } from '@nestjs/swagger';
import { Company } from '@prisma/client';

export class ResponseCompanyDto extends ResponseDto {
@ApiProperty({
  type: Array,
  description: '响应体',
  default: {
    records: [
      {
        id: '8f16a2cd-b613-4419-bfa5-996f16beaa6a',
        company_name: '公司名称',
        company_address:'公司地址',
        contact_number:'13100000021',
        file_path:'',
        createdAt: '2024-08-19T09:05:42.591Z',
        updatedAt: '2024-08-19T09:05:42.591Z',
      },
    ],
  },
})
  data : Company;
}