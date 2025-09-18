import { ApiProperty } from '@nestjs/swagger';

export class CreateSiteProjectDto {
  @ApiProperty({
    description: '公司id',
    required: true,
  })
  orgId :string;

  @ApiProperty({
    description: '项目名称',
    required: true,
  })
  projectName :string;

  @ApiProperty({
    description: '项目开始日期',
    required: false,
  })
  startDate :string;

  @ApiProperty({
    description: '项目结束日期',
    required: false,
  })
  endDate :string;

  @ApiProperty({
    description: '项目状态',
    required: false,
  })
  projectStatus :string;

  @ApiProperty({
    description: '项目负责人id',
    required: false,
  })
  leaderId :string;

  @ApiProperty({
    description: '项目描述',
    required: false,
  })
  projectDescription :string;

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
  actualCost:number;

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
  contractId :string;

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
