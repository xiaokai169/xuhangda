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

export class CreateEmployeeDto {
  @ApiProperty({ description: '员工姓名（2-50个字符）', example: '张三' })
  @IsString()
  @IsNotEmpty()
  @Matches(/^[\u4e00-\u9fa5a-zA-Z]{2,50}$/, { message: '姓名格式不正确' })
  name: string;

  @ApiProperty({ description: '身份证号（18位）', example: '110101199001011234' })
  @IsString()
  @IsNotEmpty()
  // @IdNumberValidator()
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

  /*--单价--*/
  @ApiProperty({
    type:String,
    required:true,
    description:'单价'
  })
  price?
  @ApiProperty({
    description: '档案编号（系统唯一）',
  })
  @IsString()
  @IsNotEmpty()
  archive_number: string;
  @ApiProperty({
    description: '劳务合同编码（系统唯一）',
  })
  service_contract_number?: string;

  @ApiProperty({
    description: '手机号（11位中国大陆）',
    example: '13800138000'
  })
  @IsString()
  @Matches(/^1[2-9]\d{9}$/, { message: '手机号格式不正确' })
  phone: string;

  @ApiProperty({
    description: '考核评分（0-100分）',
    example: 85
  })
  assessmentScore?: number;

  @ApiProperty({
    description: '入职日期（ISO8601格式）',
    example: '2023-03-15T00:00:00.000Z',
    name: 'entry_date'
  })
  entryDate: string;

  @ApiPropertyOptional({
    description: '离职日期（ISO8601格式）',
    example: null,
    name: 'exit_date'
  })
  exitDate?: string;

  @ApiPropertyOptional({
    description: '备注信息（最多500字符）',
    example: '优秀员工',
    required: false
  })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  remarks?: string;
  employee_category?:string;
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
  bank_card?:string;
  opening_bank?:string;
}