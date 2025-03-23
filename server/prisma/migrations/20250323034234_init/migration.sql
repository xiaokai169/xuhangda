/*
  Warnings:

  - You are about to drop the column `bank_card` on the `Employee` table. All the data in the column will be lost.
  - You are about to drop the column `certification` on the `Employee` table. All the data in the column will be lost.
  - You are about to drop the column `contract_end_date` on the `Employee` table. All the data in the column will be lost.
  - You are about to drop the column `contract_start_date` on the `Employee` table. All the data in the column will be lost.
  - You are about to drop the column `education` on the `Employee` table. All the data in the column will be lost.
  - You are about to drop the column `email` on the `Employee` table. All the data in the column will be lost.
  - You are about to drop the column `emergency_contact_name` on the `Employee` table. All the data in the column will be lost.
  - You are about to drop the column `emergency_contact_phone` on the `Employee` table. All the data in the column will be lost.
  - You are about to drop the column `employee_name` on the `Employee` table. All the data in the column will be lost.
  - You are about to drop the column `employee_number` on the `Employee` table. All the data in the column will be lost.
  - You are about to drop the column `ethnicity` on the `Employee` table. All the data in the column will be lost.
  - You are about to drop the column `graduate_date` on the `Employee` table. All the data in the column will be lost.
  - You are about to drop the column `graduate_school` on the `Employee` table. All the data in the column will be lost.
  - You are about to drop the column `health_status` on the `Employee` table. All the data in the column will be lost.
  - You are about to drop the column `hire_date` on the `Employee` table. All the data in the column will be lost.
  - You are about to drop the column `id_number` on the `Employee` table. All the data in the column will be lost.
  - You are about to drop the column `introduction` on the `Employee` table. All the data in the column will be lost.
  - You are about to drop the column `is_del` on the `Employee` table. All the data in the column will be lost.
  - You are about to drop the column `major` on the `Employee` table. All the data in the column will be lost.
  - You are about to drop the column `marital_status` on the `Employee` table. All the data in the column will be lost.
  - You are about to drop the column `opening_bank` on the `Employee` table. All the data in the column will be lost.
  - You are about to drop the column `photo` on the `Employee` table. All the data in the column will be lost.
  - You are about to drop the column `political_status` on the `Employee` table. All the data in the column will be lost.
  - You are about to drop the column `price` on the `Employee` table. All the data in the column will be lost.
  - You are about to drop the column `probation_end_date` on the `Employee` table. All the data in the column will be lost.
  - You are about to drop the column `provident_fund_base` on the `Employee` table. All the data in the column will be lost.
  - You are about to drop the column `recommender_contact` on the `Employee` table. All the data in the column will be lost.
  - You are about to drop the column `recommender_name` on the `Employee` table. All the data in the column will be lost.
  - You are about to drop the column `recruitment_channel` on the `Employee` table. All the data in the column will be lost.
  - You are about to drop the column `resignation_date` on the `Employee` table. All the data in the column will be lost.
  - You are about to drop the column `resignation_reason` on the `Employee` table. All the data in the column will be lost.
  - You are about to drop the column `social_security_base` on the `Employee` table. All the data in the column will be lost.
  - You are about to drop the column `social_security_number` on the `Employee` table. All the data in the column will be lost.
  - You are about to drop the column `work_location` on the `Employee` table. All the data in the column will be lost.
  - You are about to drop the column `actual_delivery_date` on the `Purchase` table. All the data in the column will be lost.
  - You are about to drop the column `company_id` on the `Purchase` table. All the data in the column will be lost.
  - You are about to drop the column `delivery_address` on the `Purchase` table. All the data in the column will be lost.
  - You are about to drop the column `expected_delivery_date` on the `Purchase` table. All the data in the column will be lost.
  - You are about to drop the column `goods_description` on the `Purchase` table. All the data in the column will be lost.
  - You are about to drop the column `invoice_number` on the `Purchase` table. All the data in the column will be lost.
  - You are about to drop the column `payment_method` on the `Purchase` table. All the data in the column will be lost.
  - You are about to drop the column `project_id` on the `Purchase` table. All the data in the column will be lost.
  - You are about to drop the column `purchase_status` on the `Purchase` table. All the data in the column will be lost.
  - You are about to drop the column `purchaser_id` on the `Purchase` table. All the data in the column will be lost.
  - You are about to drop the column `supplier_name` on the `Purchase` table. All the data in the column will be lost.
  - You are about to drop the column `total_amount` on the `Purchase` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[idNumber]` on the table `Employee` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[archive_number]` on the table `Employee` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[project_id,employee_id]` on the table `projectToEmployee` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `age` to the `Employee` table without a default value. This is not possible if the table is not empty.
  - Added the required column `archive_number` to the `Employee` table without a default value. This is not possible if the table is not empty.
  - Added the required column `department` to the `Employee` table without a default value. This is not possible if the table is not empty.
  - Added the required column `entry_date` to the `Employee` table without a default value. This is not possible if the table is not empty.
  - Added the required column `idNumber` to the `Employee` table without a default value. This is not possible if the table is not empty.
  - Added the required column `name` to the `Employee` table without a default value. This is not possible if the table is not empty.
  - Added the required column `position` to the `Employee` table without a default value. This is not possible if the table is not empty.
  - Made the column `address` on table `Employee` required. This step will fail if there are existing NULL values in that column.
  - Added the required column `amount` to the `Purchase` table without a default value. This is not possible if the table is not empty.
  - Added the required column `name` to the `Purchase` table without a default value. This is not possible if the table is not empty.
  - Added the required column `quantity` to the `Purchase` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "Employee_employee_number_key";

-- DropIndex
DROP INDEX "employee_bank_ard";

-- DropIndex
DROP INDEX "employee_employee_name";

-- DropIndex
DROP INDEX "employee_id_number";

-- DropIndex
DROP INDEX "employee_phone";

-- AlterTable
ALTER TABLE "Employee" DROP COLUMN "bank_card",
DROP COLUMN "certification",
DROP COLUMN "contract_end_date",
DROP COLUMN "contract_start_date",
DROP COLUMN "education",
DROP COLUMN "email",
DROP COLUMN "emergency_contact_name",
DROP COLUMN "emergency_contact_phone",
DROP COLUMN "employee_name",
DROP COLUMN "employee_number",
DROP COLUMN "ethnicity",
DROP COLUMN "graduate_date",
DROP COLUMN "graduate_school",
DROP COLUMN "health_status",
DROP COLUMN "hire_date",
DROP COLUMN "id_number",
DROP COLUMN "introduction",
DROP COLUMN "is_del",
DROP COLUMN "major",
DROP COLUMN "marital_status",
DROP COLUMN "opening_bank",
DROP COLUMN "photo",
DROP COLUMN "political_status",
DROP COLUMN "price",
DROP COLUMN "probation_end_date",
DROP COLUMN "provident_fund_base",
DROP COLUMN "recommender_contact",
DROP COLUMN "recommender_name",
DROP COLUMN "recruitment_channel",
DROP COLUMN "resignation_date",
DROP COLUMN "resignation_reason",
DROP COLUMN "social_security_base",
DROP COLUMN "social_security_number",
DROP COLUMN "work_location",
ADD COLUMN     "age" INTEGER NOT NULL,
ADD COLUMN     "archive_number" TEXT NOT NULL,
ADD COLUMN     "assessmentScore" INTEGER,
ADD COLUMN     "department" TEXT NOT NULL,
ADD COLUMN     "entry_date" TIMESTAMP(3) NOT NULL,
ADD COLUMN     "exit_date" TIMESTAMP(3),
ADD COLUMN     "idNumber" TEXT NOT NULL,
ADD COLUMN     "name" TEXT NOT NULL,
ADD COLUMN     "position" TEXT NOT NULL,
ADD COLUMN     "remarks" TEXT,
ALTER COLUMN "gender" SET DATA TYPE TEXT,
ALTER COLUMN "address" SET NOT NULL,
ALTER COLUMN "address" SET DATA TYPE TEXT,
ALTER COLUMN "phone" SET DATA TYPE TEXT;

-- AlterTable
ALTER TABLE "Purchase" DROP COLUMN "actual_delivery_date",
DROP COLUMN "company_id",
DROP COLUMN "delivery_address",
DROP COLUMN "expected_delivery_date",
DROP COLUMN "goods_description",
DROP COLUMN "invoice_number",
DROP COLUMN "payment_method",
DROP COLUMN "project_id",
DROP COLUMN "purchase_status",
DROP COLUMN "purchaser_id",
DROP COLUMN "supplier_name",
DROP COLUMN "total_amount",
ADD COLUMN     "amount" DECIMAL(10,2) NOT NULL,
ADD COLUMN     "manufacturer" VARCHAR(50),
ADD COLUMN     "name" VARCHAR(50) NOT NULL,
ADD COLUMN     "quantity" TEXT NOT NULL,
ALTER COLUMN "purchase_date" SET DATA TYPE VARCHAR(30);

-- CreateTable
CREATE TABLE "salary_sheets" (
    "id" TEXT NOT NULL,
    "project_id" TEXT NOT NULL,
    "salary_month" TIMESTAMP(3) NOT NULL,
    "prepared_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "salary_sheets_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "salary_records" (
    "id" TEXT NOT NULL,
    "sheet_id" TEXT NOT NULL,
    "employee_name" TEXT NOT NULL,
    "id_number" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "entry_date" TIMESTAMP(3) NOT NULL,
    "exit_date" TIMESTAMP(3),
    "unit_price" DECIMAL(65,30) NOT NULL,
    "working_hours" DECIMAL(65,30) NOT NULL,
    "gross_pay" DECIMAL(65,30) NOT NULL,
    "net_pay" DECIMAL(65,30) NOT NULL,
    "bank_account" TEXT NOT NULL,
    "bank_name" TEXT NOT NULL,
    "confirmed_by" TEXT NOT NULL,
    "salarySheetId" TEXT,

    CONSTRAINT "salary_records_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "deductions" (
    "id" TEXT NOT NULL,
    "record_id" TEXT NOT NULL,
    "deduction_type" TEXT NOT NULL,
    "amount" DECIMAL(65,30) NOT NULL,

    CONSTRAINT "deductions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Project_log" (
    "id" SERIAL NOT NULL,
    "projectId" TEXT NOT NULL,
    "date" TEXT NOT NULL,
    "content" TEXT NOT NULL,
    "recorder" TEXT NOT NULL,
    "attachments" TEXT[],
    "weather" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Project_log_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "idx_id_number" ON "salary_records"("id_number");

-- CreateIndex
CREATE UNIQUE INDEX "projectId_date" ON "Project_log"("projectId", "date");

-- CreateIndex
CREATE UNIQUE INDEX "Employee_idNumber_key" ON "Employee"("idNumber");

-- CreateIndex
CREATE UNIQUE INDEX "Employee_archive_number_key" ON "Employee"("archive_number");

-- CreateIndex
CREATE UNIQUE INDEX "projectId_employee_id" ON "projectToEmployee"("project_id", "employee_id");

-- AddForeignKey
ALTER TABLE "salary_sheets" ADD CONSTRAINT "salary_sheets_project_id_fkey" FOREIGN KEY ("project_id") REFERENCES "Project"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "salary_records" ADD CONSTRAINT "salary_records_sheet_id_fkey" FOREIGN KEY ("sheet_id") REFERENCES "salary_sheets"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "salary_records" ADD CONSTRAINT "salary_records_salarySheetId_fkey" FOREIGN KEY ("salarySheetId") REFERENCES "salary_sheets"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "deductions" ADD CONSTRAINT "deductions_record_id_fkey" FOREIGN KEY ("record_id") REFERENCES "salary_records"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Project_log" ADD CONSTRAINT "Project_log_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "Project"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
