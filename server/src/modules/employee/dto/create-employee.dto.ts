// src/employee/dto/create-employee.dto.ts
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsString,
  IsNotEmpty,
  IsInt,
  Min,
  Max,
  IsISO8601,
  IsOptional,
  Matches,
  IsIn, MinLength, MaxLength,
} from 'class-validator';
import { IdNumberValidator } from '@/common/decorators/id-number.decorator';

// 预定义常量
const GENDER_ENUM = ['MALE', 'FEMALE', 'OTHER'];
const POSITION_RANK = ['JUNIOR', 'MIDDLE', 'SENIOR'];

export class CreateEmployeeDto {
  @ApiProperty({ description: '员工姓名（2-50个字符）', example: '张三' })
  @IsString()
  @IsNotEmpty()
  @Matches(/^[\u4e00-\u9fa5a-zA-Z]{2,50}$/, { message: '姓名格式不正确' })
  name: string;

  @ApiProperty({ description: '身份证号（18位）', example: '110101199001011234' })
  @IsString()
  @IsNotEmpty()
  @IdNumberValidator()
  idNumber: string;

  @ApiProperty({ description: '年龄（18-65岁）', example: 30 })
  @IsInt()
  @Min(18)
  @Max(65)
  age: number;

  @ApiProperty({
    description: '性别'
  })
  @IsString()
  gender: string;

  @ApiProperty({ description: '详细地址（5-100字符）', example: '北京市朝阳区建国路100号' })
  @IsString()
  @IsNotEmpty()
  @MinLength(5)
  @MaxLength(100)
  address: string;

  @ApiProperty({ description: '职位名称', example: '高级软件工程师' })
  @IsString()
  @IsNotEmpty()
  position: string;

  @ApiProperty({ description: '所属部门', example: '技术研发部' })
  @IsString()
  @IsNotEmpty()
  department: string;

  @ApiProperty({
    description: '档案编号（系统唯一）',
    example: 'ARCH-2023-001',
    name: 'archive_number'
  })
  @IsString()
  @IsNotEmpty()
  recordNumber: string;

  @ApiProperty({
    description: '手机号（11位中国大陆）',
    example: '13800138000'
  })
  @IsString()
  @Matches(/^1[3-9]\d{9}$/, { message: '手机号格式不正确' })
  phone: string;

  @ApiProperty({
    description: '考核评分（0-100分）',
    example: 85
  })
  @IsInt()
  @Min(0)
  @Max(100)
  assessmentScore: number;

  @ApiProperty({
    description: '入职日期（ISO8601格式）',
    example: '2023-03-15T00:00:00.000Z',
    name: 'entry_date'
  })
  @IsISO8601({ strict: true })
  entryDate: Date;

  @ApiPropertyOptional({
    description: '离职日期（ISO8601格式）',
    example: null,
    name: 'exit_date'
  })
  @IsOptional()
  @IsISO8601({ strict: true })
  exitDate?: Date;

  @ApiPropertyOptional({
    description: '备注信息（最多500字符）',
    example: '优秀员工',
    required: false
  })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  remarks?: string;

  @ApiProperty({
    description: '所属组织ID（50字符）',
    example: 'org_tech_001'
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  org_id: string;

  @ApiProperty({
    description: '岗位编码（30字符）',
    example: 'POS_DEV_001'
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(30)
  position_code: string;

  @ApiProperty({
    description: '员工状态编码（30字符）',
    example: 'STATUS_ACTIVE'
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(30)
  employee_status: string;

  @ApiPropertyOptional({
    description: '员工类别编码（30字符）',
    example: 'CAT_FULLTIME',
    required: false
  })
  @IsOptional()
  @IsString()
  @MaxLength(30)
  employeeCategory?: string;

  @ApiPropertyOptional({
    description: '职级',
    enum: POSITION_RANK,
    example: POSITION_RANK[1]
  })
  @IsOptional()
  @IsIn(POSITION_RANK)
  positionRank?: string;
}