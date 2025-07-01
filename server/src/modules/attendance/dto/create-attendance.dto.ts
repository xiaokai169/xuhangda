import { IsNotEmpty } from 'class-validator';

export class CreateAttendanceDto {
  @IsNotEmpty({ message: '员工id不能为空' })
  employee_id: string;
  signStatus?: string;
  signInDate?: string;
  remarks?: string;
  check_in_time?:number;
}
