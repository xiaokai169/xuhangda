import { IsOptional, IsString, IsInt, IsDateString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class ParamsEmployeeDto {
  @IsOptional()
  @IsString()
  name?: string; // 支持模糊查询可改为 name__contains[1,4](@ref)
  exportFlag?:boolean;
  @IsOptional()
  @IsString()
  idNumber?: string; // 身份证号精确匹配

  @IsOptional()
  @IsInt({ message: "年龄需为整数" })
  age?: number; // 可扩展为 age__gt/age__lt 范围查询[2](@ref)

  @IsOptional()
  @IsString()
  department?: string; // 部门名称精确匹配

  @IsOptional()
  @IsDateString()
  entryDate_start?: Date; // 入职时间范围查询
  @IsOptional()
  @IsDateString()
  entryDate_end?: Date;
  /*--单价--*/
  @IsOptional()
  price?
  // 关联字段查询（基于字典表）
  @IsOptional()
  @IsString()
  employee_status?: string; // 使用字典code查询状态[4](@ref)

  @IsOptional()
  @IsString()
  org_id?: string; // 所属组织ID精确匹配
  @IsOptional()
  @IsString()
  project_id?: string; // 所属组织ID精确匹配
  // 分页参数
  @IsOptional()
  @IsInt()
  page: number = 1; // 默认第一页

  @IsOptional()
  @IsInt()
  pageSize: number = 10; // 默认每页10条
}