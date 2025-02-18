/*
  Warnings:

  - You are about to drop the column `clock_in_time` on the `Attendance` table. All the data in the column will be lost.
  - You are about to drop the column `clock_out_time` on the `Attendance` table. All the data in the column will be lost.
  - You are about to drop the column `is_absent` on the `Attendance` table. All the data in the column will be lost.
  - You are about to drop the column `is_late` on the `Attendance` table. All the data in the column will be lost.
  - You are about to drop the column `leave_end_time` on the `Attendance` table. All the data in the column will be lost.
  - You are about to drop the column `leave_start_time` on the `Attendance` table. All the data in the column will be lost.
  - You are about to drop the column `leave_type` on the `Attendance` table. All the data in the column will be lost.
  - You are about to drop the column `overtime_hours` on the `Attendance` table. All the data in the column will be lost.
  - You are about to drop the column `work_hours` on the `Attendance` table. All the data in the column will be lost.
  - You are about to drop the column `company_id` on the `Project` table. All the data in the column will be lost.
  - Added the required column `org_id` to the `Project` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "Project" DROP CONSTRAINT "Project_company_id_fkey";

-- AlterTable
ALTER TABLE "Attendance" DROP COLUMN "clock_in_time",
DROP COLUMN "clock_out_time",
DROP COLUMN "is_absent",
DROP COLUMN "is_late",
DROP COLUMN "leave_end_time",
DROP COLUMN "leave_start_time",
DROP COLUMN "leave_type",
DROP COLUMN "overtime_hours",
DROP COLUMN "work_hours";

-- AlterTable
ALTER TABLE "Project" DROP COLUMN "company_id",
ADD COLUMN     "org_id" TEXT NOT NULL;

-- AddForeignKey
ALTER TABLE "Attendance" ADD CONSTRAINT "Attendance_employee_id_fkey" FOREIGN KEY ("employee_id") REFERENCES "Employee"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Project" ADD CONSTRAINT "Project_org_id_fkey" FOREIGN KEY ("org_id") REFERENCES "Organization"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;
