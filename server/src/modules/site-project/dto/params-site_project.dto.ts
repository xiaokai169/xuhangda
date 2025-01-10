import { ApiProperty } from '@nestjs/swagger';
import { PaginatingDTO } from '@/dto/params.dto';

export class ParamsSiteProjectDto extends PaginatingDTO{

  @ApiProperty({
    description: '项目名称',
    required: false,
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
    description: '项目优先级',
    required: false,
  })
  priority :string;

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
    description: '分页',
    required: false,
    default: 1,
  })
  current:number;

  @ApiProperty({
    description: '分页',
    required: false,
    default: 1000,
  })
  size :number;
}
