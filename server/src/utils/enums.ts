// export enum AttendanceStatus {
//   Normal = 正常出勤,
//   Late = 迟到,
//   EarlyLeave = 早退,
//   Absenteeism = 旷工,
//   Leave = 请假,
//   Overtime = 加班,
//   FieldWork = 外勤,
//   Other = 其他
// }
//
// export enum WorkShift {
//   NormalShift = 正常班,
//   HolidayShift = 节假日,
//   OtherShift = 其他
// }
// 1人工录入,2面部识别,3指纹打卡,4app打卡,5其他
//
// export enum WorkType {
//   正常工作,
//   节假日,
//   其他
// }

// enum gender{
//   男,
//   女
// }
//
// console.log(gender);

// nest g resource 模块名称 --path src/存放位置   npm prisma migrate dev --name 表名  更新表到prisma下
// npm prisma generate  生成prisma下的client
//  获取数据库表的信息到 prisma 下
// npm prisma db seed  生成数据到数据库
// npm prisma db push  推送prisma下的表到数据库
// npm prisma db pull  拉去数据库的表到prisma下


/******
 1.  公司表
 2.  项目表
 3.  人员表
 4.  采购表
 5.  考勤表
 6.  工资表
 7.  固定资产表
 8.  合同表

 -- 公司表
 CREATE TABLE companies (
 company_id SERIAL PRIMARY KEY,
 company_name VARCHAR(255) NOT NULL,
 company_address VARCHAR(255),
 contact_phone VARCHAR(20),
 website VARCHAR(255)
 );

 -- 项目表
 CREATE TABLE projects (
 project_id SERIAL PRIMARY KEY,
 project_name VARCHAR(255) NOT NULL,
 company_id INT REFERENCES companies(company_id),
 start_date DATE,
 end_date DATE,
 project_description TEXT
 );

 -- 人员表
 CREATE TABLE employees (
 employee_id SERIAL PRIMARY KEY,
 first_name VARCHAR(50) NOT NULL,
 last_name VARCHAR(50) NOT NULL,
 email VARCHAR(255) UNIQUE,
 phone_number VARCHAR(20),
 hire_date DATE
 );

 -- 采购表
 CREATE TABLE purchases (
 purchase_id SERIAL PRIMARY KEY,
 purchase_date DATE,
 employee_id INT REFERENCES employees(employee_id),
 item_name VARCHAR(255),
 quantity INT,
 unit_price DECIMAL(10, 2),
 total_price DECIMAL(10, 2),
 supplier_name VARCHAR(255)
 );

 -- 考勤表
 CREATE TABLE attendances (
 attendance_id SERIAL PRIMARY KEY,
 employee_id INT REFERENCES employees(employee_id),
 attendance_date DATE,
 check_in_time TIMESTAMP,
 check_out_time TIMESTAMP
 );

 -- 工资表
 CREATE TABLE salaries (
 salary_id SERIAL PRIMARY KEY,
 employee_id INT REFERENCES employees(employee_id),
 salary_amount DECIMAL(10, 2),
 payment_date DATE
 );

 -- 固定资产表
 CREATE TABLE fixed_assets (
 asset_id SERIAL PRIMARY KEY,
 asset_name VARCHAR(255),
 purchase_price DECIMAL(10, 2),
 purchase_date DATE,
 depreciation_rate DECIMAL(5, 2),
 current_value DECIMAL(10, 2)
 );

 -- 合同表
 CREATE TABLE contracts (
 contract_id SERIAL PRIMARY KEY,
 contract_number VARCHAR(50),
 company_id INT REFERENCES companies(company_id),
 start_date DATE,
 end_date DATE,
 contract_value DECIMAL(10, 2),
 contract_description TEXT
 );


 ******/