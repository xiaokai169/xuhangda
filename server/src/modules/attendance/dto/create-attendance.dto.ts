import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty } from 'class-validator';

export class CreateAttendanceDto {
  @ApiProperty({
    type: String,
    required:true,
    description:'员工id',
  })
  @IsNotEmpty({message:'员工id不能为空'})
  employee_id: string;

  @ApiProperty({
    type: String,
    required:true,
    description:'项目id',
  })
  @IsNotEmpty({message:'项目id不能为空'})
  project_id: string;

  @ApiProperty({
    type: String,
    required:true,
    description:'考勤日期',
  })
  @IsNotEmpty({message:'考勤日期不能为空'})
  attendance_date: string;

  @ApiProperty({
    type: String,
    required:true,
    description:'排班类型',
  })
  @IsNotEmpty({message:'排班类型不能为空'})
  work_shift: string;
  @ApiProperty({
    type: String,
    required:true,
    description:'上班状态',
  })
  @IsNotEmpty({message:'上班状态不能为空'})
  attendance_status: string;

  @ApiProperty({
    type: String,
    required:true,
    description:'请假类型',
  })
  leave_type?: string;

  @ApiProperty({
    type: String,
    required:true,
    description:'请假天数',
  })
  leave_days?: string;

  @ApiProperty({
    type: String,
    required:true,
    description:'加班类型',
  })
  overtime_hovers: string;

  @ApiProperty({
    type: String,
    required:true,
    description:'加班小时数',
  })
  check_in_device: string;
  @ApiProperty({
    type: String,
    required:true,
    description:'备注',
  })
  remarks?: string;
}
