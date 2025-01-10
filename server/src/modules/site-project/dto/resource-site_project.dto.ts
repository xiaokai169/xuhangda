import { ResponseDto } from '@/dto/response.dto';
import { ApiProperty } from '@nestjs/swagger';
import { Project } from '@prisma/client';

export class ResponseSiteProjectDto extends ResponseDto {
  @ApiProperty({
    type: Array,
    description: '响应体',
    default: {
      records: [
        {
          id: '8f16a2cd-b613-4419-bfa5-996f16beaa6a',
          project_name:'项目',
          start_date:'2024-08-19',
          end_date:'2024-08-20',
          company_id:'11111',
          company_name:'11111',
          project_status:'XMZT_001',
          leader_id:'0002',
          project_description:'不',
          priority:'YXJ_00',
          budget:'1000',
          actual_cost:'实际成本',
          progress:'XMJD_001',
          customer:'客户',
          contract_id:'合同编号',
          remarks:'备注',
          createdAt: '2024-08-19T09:05:42.591Z',
          updatedAt: '2024-08-19T09:05:42.591Z',
        },
      ],
    },
  })
  data : Project;
}