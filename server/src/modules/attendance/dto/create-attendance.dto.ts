import { IsNotEmpty } from 'class-validator';

export class CreateAttendanceDto {
  @IsNotEmpty({ message: '员工id不能为空' })
  employee_id: string;
  @IsNotEmpty({message:'公司id不能为空'})
  org_id: string;
  @IsNotEmpty({ message: '项目id不能为空' })
  project_id: string;
  signInDate: string;
  @IsNotEmpty({ message: '考勤状态不能为空' })
  signStatus: string;
  remarks: string;
  overtime_hours:number;


}
