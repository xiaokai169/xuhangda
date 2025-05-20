/*
  Warnings:

  - You are about to drop the column `prepared_at` on the `salary_sheets` table. All the data in the column will be lost.
  - You are about to drop the column `project_id` on the `salary_sheets` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[salary_month,employee_id]` on the table `salary_sheets` will be added. If there are existing duplicate values, this will fail.
  - Changed the type of `purchase_date` on the `Purchase` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Added the required column `actualPay` to the `salary_sheets` table without a default value. This is not possible if the table is not empty.
  - Added the required column `employee_id` to the `salary_sheets` table without a default value. This is not possible if the table is not empty.
  - Added the required column `shouldPay` to the `salary_sheets` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updatedAt` to the `salary_sheets` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "Message" DROP CONSTRAINT "Message_userId_fkey";

-- DropForeignKey
ALTER TABLE "Purchase" DROP CONSTRAINT "Purchase_org_id_fkey";

-- DropForeignKey
ALTER TABLE "salary_records" DROP CONSTRAINT "salary_records_salarySheetId_fkey";

-- DropForeignKey
ALTER TABLE "salary_records" DROP CONSTRAINT "salary_records_sheet_id_fkey";

-- DropForeignKey
ALTER TABLE "salary_sheets" DROP CONSTRAINT "salary_sheets_project_id_fkey";

-- AlterTable
ALTER TABLE "Employee" ADD COLUMN     "contract_code" VARCHAR(50);

-- AlterTable
ALTER TABLE "Message" ALTER COLUMN "userId" DROP NOT NULL;

-- AlterTable
ALTER TABLE "Purchase" ADD COLUMN     "projectId" TEXT,
ADD COLUMN     "unit" VARCHAR(50),
DROP COLUMN "purchase_date",
ADD COLUMN     "purchase_date" TIMESTAMP(3) NOT NULL,
ALTER COLUMN "quantity" DROP NOT NULL,
ALTER COLUMN "org_id" DROP NOT NULL,
ALTER COLUMN "price" DROP NOT NULL;

-- AlterTable
ALTER TABLE "salary_sheets" DROP COLUMN "prepared_at",
DROP COLUMN "project_id",
ADD COLUMN     "actualPay" DECIMAL(10,2) NOT NULL,
ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "employee_id" TEXT NOT NULL,
ADD COLUMN     "obtain" DECIMAL(10,2),
ADD COLUMN     "paymentOnBehalf" DECIMAL(10,2),
ADD COLUMN     "shouldPay" DECIMAL(10,2) NOT NULL,
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL,
ADD COLUMN     "withhold" DECIMAL(10,2),
ALTER COLUMN "salary_month" SET DATA TYPE TEXT;

-- CreateTable
CREATE TABLE "project_statistics" (
    "id" TEXT NOT NULL,
    "projectId" TEXT NOT NULL,
    "employeeNum" INTEGER NOT NULL,
    "totalTime" DECIMAL(10,2),
    "overtimeWage" DECIMAL(10,2),
    "naturalWages" DECIMAL(10,2),
    "expenditureForProcurement" DECIMAL(10,2),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "project_statistics_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "project_statistics_projectId_key" ON "project_statistics"("projectId");

-- CreateIndex
CREATE UNIQUE INDEX "salary_sheets_salary_month_employee_id_key" ON "salary_sheets"("salary_month", "employee_id");

-- AddForeignKey
ALTER TABLE "Message" ADD CONSTRAINT "Message_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Purchase" ADD CONSTRAINT "Purchase_org_id_fkey" FOREIGN KEY ("org_id") REFERENCES "Organization"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Purchase" ADD CONSTRAINT "Purchase_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "Project"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "salary_sheets" ADD CONSTRAINT "salary_sheets_employee_id_fkey" FOREIGN KEY ("employee_id") REFERENCES "Employee"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "project_statistics" ADD CONSTRAINT "project_statistics_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "Project"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
