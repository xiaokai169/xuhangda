-- DropForeignKey
ALTER TABLE "Employee" DROP CONSTRAINT "Employee_employee_category_fkey";

-- DropForeignKey
ALTER TABLE "Employee" DROP CONSTRAINT "Employee_employee_status_fkey";

-- DropForeignKey
ALTER TABLE "Employee" DROP CONSTRAINT "Employee_org_id_fkey";

-- DropForeignKey
ALTER TABLE "Employee" DROP CONSTRAINT "Employee_position_code_fkey";

-- AlterTable
ALTER TABLE "Employee" ALTER COLUMN "employee_status" SET DATA TYPE VARCHAR(30),
ALTER COLUMN "employee_category" SET DATA TYPE VARCHAR(30),
ALTER COLUMN "position_code" SET DATA TYPE VARCHAR(30);
