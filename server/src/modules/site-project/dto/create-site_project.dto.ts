import { ApiProperty } from '@nestjs/swagger';

export class CreateSiteProjectDto {
  @ApiProperty({
    description: '公司id',
    required: true,
  })
  org_id :string;

  @ApiProperty({
    description: '项目名称',
    required: true,
  })
  project_name :string;

  @ApiProperty({
    description: '项目开始日期',
    required: false,
  })
  start_date :string;

  @ApiProperty({
    description: '项目结束日期',
    required: false,
  })
  end_date :string;

  @ApiProperty({
    description: '公司id',
    required: true,
  })
  company_id :string;

  @ApiProperty({
    description: '项目状态',
    required: false,
  })
  project_status :string;

  @ApiProperty({
    description: '项目负责人id',
    required: false,
  })
  leader_id :string;

  @ApiProperty({
    description: '项目描述',
    required: false,
  })
  project_description :string;

  @ApiProperty({
    description: '项目优先级',
    required: true,
  })
  priority :string;

  @ApiProperty({
    description: '项目预算',
    required: false,
  })
  budget :number;

  @ApiProperty({
    description: '实际成本',
    required: false,
  })
  actual_cost:number;

  @ApiProperty({
    description: '项目进度',
    required: false,
  })
  progress:string;

  @ApiProperty({
    description: '项目类型',
    required: false,
  })
  customer :string;

  @ApiProperty({
    description: '合同id',
    required: false,
  })
  contract_id :string;

  @ApiProperty({
    description: '备注',
    required: false,
  })
  remarks :string;
  @ApiProperty({
    description: '人员列表',
    required: false,
  })
  employeeList :any;
}
