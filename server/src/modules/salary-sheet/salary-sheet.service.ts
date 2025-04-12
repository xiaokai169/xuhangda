import { Injectable } from '@nestjs/common';
import { CreateSalarySheetDto } from './dto/create-salary-sheet.dto';
import { UpdateSalarySheetDto } from './dto/update-salary-sheet.dto';
import { PrismaService } from '@/modules/prisma/prisma.service';
import { EmployeeService } from '@/modules/employee/employee.service';
import dayjs from 'dayjs';

@Injectable()
export class SalarySheetService {
  constructor(private readonly prisma: PrismaService, private EmployeeService: EmployeeService) {

  }
  create(createSalarySheetDto: CreateSalarySheetDto) {
    return 'This action adds a new salarySheet';
  }

  findAll() {
    return `This action returns all salarySheet`;
  }
  async createSalary(){
    const result = await this.EmployeeService.findSalary(String(dayjs('2025-05-01').format('YYYY-MM-DD'))); 
    if(result.code == 200) {
      result.data.forEach((ele:any)=>{
        if(!ele.total) {
          ele.total = 0;
        }
        ele.attendance.forEach((e:any)=>{
          if(e.check_in_time!=null) {
            ele.total+=e.check_in_time;
          }
        })
      })
      console.log(result.data);
    }
  }
  findOne(id: number) {
    return `This action returns a #${id} salarySheet`;
  }

  update(id: number, updateSalarySheetDto: UpdateSalarySheetDto) {
    return `This action updates a #${id} salarySheet`;
  }

  remove(id: number) {
    return `This action removes a #${id} salarySheet`;
  }
}
