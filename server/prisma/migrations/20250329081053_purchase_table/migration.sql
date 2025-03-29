/*
  Warnings:

  - You are about to drop the column `org_id` on the `Attendance` table. All the data in the column will be lost.
  - You are about to drop the column `overtime_hours` on the `Attendance` table. All the data in the column will be lost.
  - You are about to drop the column `project_id` on the `Attendance` table. All the data in the column will be lost.
  - The `attendance_date` column on the `Attendance` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - You are about to drop the column `entry_date` on the `Employee` table. All the data in the column will be lost.
  - You are about to drop the column `exit_date` on the `Employee` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[service_contract_number]` on the table `Employee` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `org_id` to the `Purchase` table without a default value. This is not possible if the table is not empty.
  - Added the required column `price` to the `Purchase` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Attendance" DROP COLUMN "org_id",
DROP COLUMN "overtime_hours",
DROP COLUMN "project_id",
ADD COLUMN     "check_in_time" DOUBLE PRECISION,
DROP COLUMN "attendance_date",
ADD COLUMN     "attendance_date" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP;

-- AlterTable
ALTER TABLE "Employee" DROP COLUMN "entry_date",
DROP COLUMN "exit_date",
ADD COLUMN     "bank_card" VARCHAR(50),
ADD COLUMN     "entryDate" VARCHAR(50),
ADD COLUMN     "exitDate" VARCHAR(50),
ADD COLUMN     "opening_bank" VARCHAR(100),
ADD COLUMN     "service_contract_number" TEXT;

-- AlterTable
ALTER TABLE "Purchase" ADD COLUMN     "org_id" TEXT NOT NULL,
ADD COLUMN     "price" DECIMAL(10,2) NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Attendance_employee_id_attendance_date_key" ON "Attendance"("employee_id", "attendance_date");

-- CreateIndex
CREATE UNIQUE INDEX "Employee_service_contract_number_key" ON "Employee"("service_contract_number");

-- AddForeignKey
ALTER TABLE "Purchase" ADD CONSTRAINT "Purchase_org_id_fkey" FOREIGN KEY ("org_id") REFERENCES "Organization"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
