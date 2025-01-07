/*
  Warnings:

  - You are about to drop the `OAAttendance` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `oa_person_info` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropTable
DROP TABLE "OAAttendance";

-- DropTable
DROP TABLE "oa_person_info";

-- CreateTable
CREATE TABLE "Company" (
    "id" SERIAL NOT NULL,
    "company_name" VARCHAR(100) NOT NULL,
    "company_address" TEXT NOT NULL,
    "contact_number" VARCHAR(11) NOT NULL,
    "file_path" TEXT,
    "createdAt" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Company_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Project" (
    "id" SERIAL NOT NULL,
    "project_name" VARCHAR(100) NOT NULL,
    "start_date" VARCHAR(10) NOT NULL,
    "end_date" VARCHAR(10),
    "company_id" VARCHAR(30) NOT NULL,
    "project_status" VARCHAR(10) NOT NULL,
    "is_del" VARCHAR(5) NOT NULL,
    "leader_id" VARCHAR(30),
    "project_description" VARCHAR(200),
    "priority" VARCHAR(10) NOT NULL,
    "budget" DECIMAL(10,2),
    "actual_cost" DECIMAL(10,2),
    "progress" DECIMAL(5,2) DEFAULT 0.00,
    "customer" VARCHAR(30),
    "contract_id" VARCHAR(30),
    "remarks" VARCHAR(200),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Project_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Employee" (
    "id" SERIAL NOT NULL,
    "employee_name" VARCHAR(20) NOT NULL,
    "gender" VARCHAR(10) NOT NULL,
    "id_number" VARCHAR(20) NOT NULL,
    "hire_date" VARCHAR(20),
    "project_id" VARCHAR(30),
    "company_id" VARCHAR(30) NOT NULL,
    "is_del" VARCHAR(10) NOT NULL,
    "bank_card" VARCHAR(30),
    "opening_bank" VARCHAR(200),
    "address" VARCHAR(200),
    "phone" VARCHAR(11) NOT NULL,
    "position" VARCHAR(20) NOT NULL,
    "education" VARCHAR(20),
    "price" DECIMAL(10,2) NOT NULL,
    "major" VARCHAR(20),
    "email" VARCHAR(20),
    "emergency_contact_name" VARCHAR(20),
    "emergency_contact_phone" VARCHAR(20),
    "marital_status" VARCHAR(20),
    "nationality" VARCHAR(20),
    "passport_number" VARCHAR(30),
    "social_security_number" VARCHAR(30),
    "probation_end_date" VARCHAR(20),
    "contract_start_date" VARCHAR(20) NOT NULL,
    "contract_end_date" VARCHAR(20),
    "certification" VARCHAR(30),
    "employee_status" VARCHAR(20) NOT NULL,
    "photo" TEXT,
    "ethnicity" VARCHAR(20),
    "political_status" VARCHAR(20),
    "work_location" VARCHAR(200),
    "employee_category" VARCHAR(20) NOT NULL,
    "health_status" VARCHAR(50),
    "language_ability" VARCHAR(20),
    "hobbies" VARCHAR(200),
    "introduction" VARCHAR(200),
    "recommender_name" VARCHAR(20),
    "recommender_contact" VARCHAR(11),
    "employee_number" VARCHAR(20) NOT NULL,
    "graduate_school" VARCHAR(50),
    "graduate_date" VARCHAR(20),
    "social_security_base" DECIMAL(10,2),
    "provident_fund_base" DECIMAL(10,2),
    "recruitment_channel" VARCHAR(20) NOT NULL,
    "resignation_reason" VARCHAR(200),
    "resignation_date" VARCHAR(20),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Employee_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Attendance" (
    "id" SERIAL NOT NULL,
    "employee_id" VARCHAR(30) NOT NULL,
    "attendance_date" VARCHAR(20) NOT NULL,
    "work_hours" DECIMAL(5,2),
    "is_late" VARCHAR(20) NOT NULL,
    "is_absent" VARCHAR(20) NOT NULL,
    "clock_in_time" VARCHAR(20),
    "clock_out_time" VARCHAR(20),
    "overtime_hours" DECIMAL(5,2),
    "leave_type" VARCHAR(20),
    "leave_start_time" VARCHAR(20),
    "leave_end_time" VARCHAR(20),
    "remarks" VARCHAR(200),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Attendance_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Purchase" (
    "id" SERIAL NOT NULL,
    "purchase_date" VARCHAR(20) NOT NULL,
    "supplier_name" VARCHAR(20),
    "purchaser_id" VARCHAR(20),
    "project_id" VARCHAR(20),
    "company_id" VARCHAR(20),
    "purchase_status" VARCHAR(20) NOT NULL,
    "total_amount" DECIMAL(10,2),
    "payment_method" VARCHAR(20),
    "invoice_number" VARCHAR(20),
    "delivery_address" VARCHAR(20),
    "expected_delivery_date" VARCHAR(20),
    "actual_delivery_date" VARCHAR(20),
    "goods_description" VARCHAR(200),
    "remarks" VARCHAR(200),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Purchase_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Contract" (
    "id" SERIAL NOT NULL,
    "contract_name" VARCHAR(100) NOT NULL,
    "project_id" VARCHAR(20),
    "company_id" VARCHAR(20),
    "file_path" VARCHAR(200) NOT NULL,
    "remarks" VARCHAR(200),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Contract_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "FixedAsset" (
    "id" SERIAL NOT NULL,
    "project_id" VARCHAR(20),
    "company_id" VARCHAR(20),
    "asset_name" VARCHAR(100) NOT NULL,
    "asset_code" VARCHAR(20) NOT NULL,
    "asset_category" VARCHAR(20) NOT NULL,
    "purchase_date" VARCHAR(20),
    "purchase_price" DECIMAL(10,2),
    "useful_life" VARCHAR(20),
    "salvage_value" DECIMAL(10,2),
    "in_service_status" VARCHAR(20) NOT NULL,
    "location" VARCHAR(20) NOT NULL,
    "responsible_person" VARCHAR(20) NOT NULL,
    "warranty_expiration_date" VARCHAR(20),
    "remarks" VARCHAR(200),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "FixedAsset_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ConstructionLog" (
    "id" SERIAL NOT NULL,
    "project_id" VARCHAR(20) NOT NULL,
    "date" VARCHAR(20) NOT NULL,
    "weather" VARCHAR(20) NOT NULL,
    "work_shift" VARCHAR(10) NOT NULL,
    "construction_team" VARCHAR(50) NOT NULL,
    "construction_content" VARCHAR(200) NOT NULL,
    "equipment_used" VARCHAR(200) NOT NULL,
    "material_consumption" VARCHAR(200) NOT NULL,
    "quality_inspection_result" VARCHAR(20) NOT NULL,
    "safety_issues" VARCHAR(200),
    "remarks" VARCHAR(200),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ConstructionLog_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Dictionary" (
    "id" SERIAL NOT NULL,
    "dict_type" VARCHAR(30) NOT NULL,
    "dict_key" VARCHAR(30) NOT NULL,
    "dict_value" VARCHAR(100) NOT NULL,
    "is_del" VARCHAR(20) NOT NULL,
    "is_enabled" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "name" VARCHAR(50) NOT NULL,

    CONSTRAINT "Dictionary_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DictionaryType" (
    "id" SERIAL NOT NULL,
    "name" VARCHAR(30) NOT NULL,
    "code" VARCHAR(30) NOT NULL,
    "sort" VARCHAR(100) NOT NULL,
    "is_del" VARCHAR(20),
    "is_enabled" VARCHAR(20) NOT NULL,
    "createdAt" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "DictionaryType_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "company_company_name" ON "Company"("company_name");

-- CreateIndex
CREATE UNIQUE INDEX "project_project_name" ON "Project"("project_name");

-- CreateIndex
CREATE UNIQUE INDEX "employee_employee_name" ON "Employee"("employee_name");

-- CreateIndex
CREATE UNIQUE INDEX "employee_id_number" ON "Employee"("id_number");

-- CreateIndex
CREATE UNIQUE INDEX "employee_bank_ard" ON "Employee"("bank_card");

-- CreateIndex
CREATE UNIQUE INDEX "employee_phone" ON "Employee"("phone");

-- CreateIndex
CREATE UNIQUE INDEX "Employee_employee_number_key" ON "Employee"("employee_number");

-- CreateIndex
CREATE UNIQUE INDEX "Contract_contract_name_key" ON "Contract"("contract_name");

-- CreateIndex
CREATE UNIQUE INDEX "FixedAsset_asset_code_key" ON "FixedAsset"("asset_code");

-- CreateIndex
CREATE UNIQUE INDEX "DictionaryType_name_key" ON "DictionaryType"("name");

-- CreateIndex
CREATE UNIQUE INDEX "DictionaryType_code_key" ON "DictionaryType"("code");
