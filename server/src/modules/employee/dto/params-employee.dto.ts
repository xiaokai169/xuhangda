import { ApiProperty } from '@nestjs/swagger';
import { PaginatingDTO } from '@/dto/params.dto';

export class ParamsEmployeeDto extends PaginatingDTO {
  /*--人员名称--*/
  @ApiProperty({
    type:String,
    required:false,
    description:'员工名称'
  })
  employee_name:string;
  /*--项目id--*/
  @ApiProperty({
    type:String,
    required:false,
    description:'项目id'
  })
  project_id:string;

  /*--性别--*/
  @ApiProperty({
    type:String,
    required:false,
    description:'性别'
  })
  gender:string;

  /*--身份证号--*/
  @ApiProperty({
    type:String,
    required:false,
    description:'身份证号'
  })
  id_number:string;

  /*--入职日期--*/
  @ApiProperty({
    type:String,
    required:false,
    description:'入职日期'
  })
  hire_date:string;

  /*--公司id--*/
  @ApiProperty({
    type:String,
    required:false,
    description:'公司id'
  })
  company_id:string;

  /*--软删除标记 1 未删除   2已删除--*/
  @ApiProperty({
    type:String,
    required:false,
    description:'软删除标记 1未删除 2已删除'
  })
  is_del:string;

  /*--银行卡号--*/
  @ApiProperty({
    type:String,
    required:false,
    description:'银行卡号'
  })
  bank_card:string;

  /*--开户行--*/
  @ApiProperty({
    type:String,
    required:false,
    description:'开户行'
  })
  opening_bank:string;

  /*--家庭住址--*/
  @ApiProperty({
    type:String,
    required:false,
    description:'家庭住址 '
  })
  address:string;

  /*--联系电话--*/
  @ApiProperty({
    type:String,
    required:false,
    description:'联系电话'
  })
  
  phone:string;

  /*--工种--*/
  @ApiProperty({
    type:String,
    required:false,
    description:'工种'
  })
  position_code:String

  /*--学历--*/
  @ApiProperty({
    type:String,
    required:false,
    description:'学历'
  })
  education:string;
  /*--学历--*/
  @ApiProperty({
    type:String,
    required:false,
    description:'签到日期'
  })
  signInDate:string;
  /*--单价--*/
  @ApiProperty({
    type:String,
    required:false,
    description:'单价'
  })
  price:Number

  /*--专业--*/
  @ApiProperty({
    type:String,
    required:false,
    description:'专业'
  })
  major:string;

  /*--邮箱--*/
  @ApiProperty({
    type:String,
    required:false,
    description:'邮箱'
  })
  email:string;

  /*--紧急联系人--*/
  @ApiProperty({
    type:String,
    required:false,
    description:'紧急联系人'
  })
  emergency_contact_name:string;

  /*--紧急联系人电话--*/
  @ApiProperty({
    type:String,
    required:false,
    description:'紧急联系人电话'
  })
  emergency_contact_phone:string;

  /*--婚姻状态--*/
  @ApiProperty({
    type:String,
    required:false,
    description:'婚姻状态'
  })
  marital_status:string;
  // nationality
  // passport_number
  /*--社保号--*/
  @ApiProperty({
    type:String,
    required:false,
    description:'社保号'
  })
  social_security_number:string;

  /*--试用期结束日期--*/
  @ApiProperty({
    type:String,
    required:false,
    description:'试用期结束日期'
  })
  probation_end_date:string;

  /*--合同开始日期--*/
  @ApiProperty({
    type:String,
    required:false,
    description:'合同开始日期'
  })
  contract_start_date:string;

  /*--合同结束日期--*/
  @ApiProperty({
    type:String,
    required:false,
    description:'合同结束日期'
  })
  contract_end_date:string;

  /*--证书--*/
  @ApiProperty({
    type:String,
    required:false,
    description:'证书'
  })
  certification:string;

  /*--员工状态--*/
  @ApiProperty({
    type:String,
    required:false,
    description:'员工状态'
  })
  employee_status:string;

  /*--员工头像--*/
  @ApiProperty({
    type:String,
    required:false,
    description:'员工头像'
  })
  photo:string;

  /*--民族--*/
  @ApiProperty({
    type:String,
    required:false,
    description:'民族'
  })
  
  ethnicity:string;

  /*--政治面貌--*/
  @ApiProperty({
    type:String,
    required:false,
    description:'政治面貌'
  })
  
  political_status:string;

  /*--工作地点--*/
  @ApiProperty({
    type:String,
    required:false,
    description:'工作地点'
  })
  work_location:string;

  /*--员工类别--*/
  @ApiProperty({
    type:String,
    required:false,
    description:'员工类别'
  })
  
  employee_category:string;

  /*--健康状态--*/
  @ApiProperty({
    type:String,
    required:false,
    description:'健康状态'
  })
  health_status:string;


  // language_ability
  // hobbies
  /*--员工简介--*/
  @ApiProperty({
    type:String,
    required:false,
    description:'员工简介'
  })
  introduction:string;

  /*--推荐人名称--*/
  @ApiProperty({
    type:String,
    required:false,
    description:'推荐人名称'
  })
  recommender_name:string;

  /*--推荐人联系方式--*/
  @ApiProperty({
    type:String,
    required:false,
    description:'推荐人联系方式'
  })
  recommender_contact:string;

  /*--员工工号--*/
  @ApiProperty({
    type:String,
    required:false,
    description:'员工工号'
  })
  employee_number:string;

  /*--毕业院校--*/
  @ApiProperty({
    type:String,
    required:false,
    description:'毕业院校'
  })
  graduate_school:string;

  /*--毕业时间--*/
  @ApiProperty({
    type:String,
    required:false,
    description:'毕业时间'
  })
  graduate_date:string;

  /*--社保缴纳基数--*/
  @ApiProperty({
    type:String,
    required:false,
    description:'社保缴纳基数'
  })
  social_security_base:string;

  /*--公积金基数--*/
  @ApiProperty({
    type:String,
    required:false,
    description:'公积金基数'
  })
  provident_fund_base:string;

  /*--入职渠道--*/
  @ApiProperty({
    type:String,
    required:false,
    description:'入职渠道'
  })
  recruitment_channel:string;

  /*--离职原因--*/
  @ApiProperty({
    type:String,
    required:false,
    description:'离职原因'
  })
  resignation_reason:string;

  /*--离职日期--*/
  @ApiProperty({
    type:String,
    required:false,
    description:'离职日期'
  })
  resignation_date:string;
}
