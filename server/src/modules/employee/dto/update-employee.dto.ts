// update-employee.dto.ts
import { PartialType } from '@nestjs/mapped-types';
import { CreateEmployeeDto } from './create-employee.dto';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, MaxLength } from 'class-validator';

export class UpdateEmployeeDto extends PartialType(CreateEmployeeDto) {
  // 可以根据需要覆盖或添加一些字段的验证规则
  @ApiPropertyOptional({ description: '评估分数', nullable: true })
  @IsOptional()
  assessmentScore?: number;

  // 注意：isDel 字段通常不应通过常规更新操作修改，可能由删除端点单独处理
  // 身份证号、档案编号等唯一字段在更新时通常也不应修改，可根据业务需求调整
}