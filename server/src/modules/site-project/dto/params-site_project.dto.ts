import { ApiProperty } from '@nestjs/swagger';
import { PaginatingDTO } from '@/dto/params.dto';

export class ParamsSiteProjectDto {

  @ApiProperty({
    description: '项目名称',
    required: false,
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
    description: '公司id',
    required: true,
  })
  orgId :string;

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
