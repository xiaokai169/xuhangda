

comment on table "Company" is '公司表';

comment on column "Company".company_name is '公司名称';

comment on column "Company".company_address is '公司地址';

comment on column "Company".contact_number is '联系电话';

comment on column "Company".file_path is '文件地址';

comment on column "Company"."createdAt" is '创建时间';

comment on column "Company"."updatedAt" is '更新时间';



comment on table "Project" is '项目表';

comment on column "Project".project_name is '项目名称';

comment on column "Project".start_date is '开始日期';

comment on column "Project".end_date is '结束日期';

comment on column "Project".company_id is '关联公司id';

comment on column "Project".project_status is '项目状态';

comment on column "Project".is_del is '删除标记1未删除2已删除';

comment on column "Project".leader_id is '负责人id';

comment on column "Project".project_description is '项目介绍';

comment on column "Project".priority is '项目优先级';

comment on column "Project".budget is '项目预算';

comment on column "Project".actual_cost is '实际成本';

comment on column "Project".progress is '项目进度';

comment on column "Project".customer is '项目客户';

comment on column "Project".contract_id is '关联的合同id';

comment on column "Project".remarks is '备注';


comment on table "Employee" is '员工表';

comment on column "Employee".employee_name is '员工名称';

comment on column "Employee".gender is '性别 ';

comment on column "Employee".id_number is '身份证号';

comment on column "Employee".hire_date is '入职日期';

comment on column "Employee".project_id is '项目关联id';

comment on column "Employee".company_id is '公司关联id';

comment on column "Employee".is_del is '删除标记';

comment on column "Employee".bank_card is '银行卡号';

comment on column "Employee".opening_bank is '开户行';

comment on column "Employee".address is '家庭住址';

comment on column "Employee".phone is '手机号';

comment on column "Employee".position is '工种';

comment on column "Employee".education is '学历';

comment on column "Employee".price is '单价';

comment on column "Employee".major is '专业';

comment on column "Employee".email is '邮箱';

comment on column "Employee".emergency_contact_name is '紧急联系人';

comment on column "Employee".emergency_contact_phone is '紧急联系人电话';

comment on column "Employee".marital_status is '婚姻状态';

comment on column "Employee".nationality is '国籍';

comment on column "Employee".passport_number is '护照号';

comment on column "Employee".social_security_number is '社保号';

comment on column "Employee".probation_end_date is '试用结束日期';

comment on column "Employee".contract_start_date is '合同开始日期';

comment on column "Employee".contract_end_date is '合同结束日期';

comment on column "Employee".certification is '证书';

comment on column "Employee".employee_status is '员工状态';

comment on column "Employee".photo is '员工照片';

comment on column "Employee".ethnicity is '民族';

comment on column "Employee".political_status is '政治面貌';

comment on column "Employee".work_location is '工作地点';

comment on column "Employee".employee_category is '员工类别';

comment on column "Employee".health_status is '健康状态';

comment on column "Employee".language_ability is '语言能力';

comment on column "Employee".hobbies is '兴趣爱好';

comment on column "Employee".introduction is '员工简介';

comment on column "Employee".recommender_name is '推荐人名称';

comment on column "Employee".recommender_contact is '推荐人联系方式';

comment on column "Employee".employee_number is '员工工号';

comment on column "Employee".graduate_school is '毕业院校';

comment on column "Employee".graduate_date is '毕业时间';

comment on column "Employee".social_security_base is '社保缴纳基数';

comment on column "Employee".provident_fund_base is '公积金基数';

comment on column "Employee".recruitment_channel is '入职渠道';

comment on column "Employee".resignation_reason is '离职原因';

comment on column "Employee".resignation_date is '离职日期';



comment on table "Attendance" is '考勤表';

comment on column "Attendance".employee_id is '人员关联id';

comment on column "Attendance".attendance_date is '考勤日期';

comment on column "Attendance".is_late is '是否迟到';

comment on column "Attendance".is_absent is '是否旷工';

comment on column "Attendance".clock_in_time is '上班时间';

comment on column "Attendance".clock_out_time is '下班时间';

comment on column "Attendance".leave_type is '请假类型';

comment on column "Attendance".leave_start_time is '请假开始时间';

comment on column "Attendance".leave_end_time is '请假结束时间 ';

comment on column "Attendance".remarks is '备注';


comment on table "Purchase" is '采购表';

comment on column "Purchase".purchase_date is '采购日期';

comment on column "Purchase".supplier_name is '供应商';

comment on column "Purchase".purchaser_id is '采购人关联id';

comment on column "Purchase".project_id is '项目关联id';

comment on column "Purchase".company_id is '公司关联id';

comment on column "Purchase".purchase_status is '采购状态';

comment on column "Purchase".total_amount is '采购金额';

comment on column "Purchase".payment_method is '付款方式';

comment on column "Purchase".invoice_number is '发票号';

comment on column "Purchase".delivery_address is '收货地址';

comment on column "Purchase".expected_delivery_date is '预计交货日期';

comment on column "Purchase".actual_delivery_date is '实际交货日期';

comment on column "Purchase".goods_description is '货物描述';

comment on column "Purchase".remarks is '备注';


comment on table "Contract" is '合同表';

comment on column "Contract".contract_name is '合同名称';

comment on column "Contract".project_id is '项目关联id';

comment on column "Contract".company_id is '公司关联id';

comment on column "Contract".file_path is '附件地址';

comment on column "Contract".remarks is '备注';


comment on table "FixedAsset" is '固定资产表';

comment on column "FixedAsset".project_id is '项目关联id';

comment on column "FixedAsset".company_id is '公司关联id';

comment on column "FixedAsset".asset_name is '固定资产名称';

comment on column "FixedAsset".asset_code is '固定编码';

comment on column "FixedAsset".asset_category is '固定资产类型';

comment on column "FixedAsset".purchase_date is '采购日期';

comment on column "FixedAsset".purchase_price is '采购金额';

comment on column "FixedAsset".useful_life is '预计使用年限';

comment on column "FixedAsset".salvage_value is '预计残值';

comment on column "FixedAsset".in_service_status is '再用状态';

comment on column "FixedAsset".location is '存放地点';

comment on column "FixedAsset".responsible_person is '责任人';

comment on column "FixedAsset".warranty_expiration_date is '保修截止日期';

comment on column "FixedAsset".remarks is '备注';


comment on table "ConstructionLog" is '施工日志表';

comment on column "ConstructionLog".project_id is '项目关联id';

comment on column "ConstructionLog".date is '施工日期';

comment on column "ConstructionLog".weather is '天气状态';

comment on column "ConstructionLog".work_shift is '班次';

comment on column "ConstructionLog".construction_team is '施工队伍名称';

comment on column "ConstructionLog".construction_content is '施工内容';

comment on column "ConstructionLog".equipment_used is '设备使用情况';

comment on column "ConstructionLog".material_consumption is '材料消耗情况';

comment on column "ConstructionLog".quality_inspection_result is '质检结果';

comment on column "ConstructionLog".safety_issues is '安全 问题记录';

comment on column "ConstructionLog".remarks is '备注';



comment on table "Dictionary" is '字典表';

comment on column "Dictionary".dict_type is '字典类型';

comment on column "Dictionary".dict_key is '字典key';

comment on column "Dictionary".dict_value is '字典值';

comment on column "Dictionary".is_del is '删除标记';

comment on column "Dictionary".is_enabled is '是否启用';



