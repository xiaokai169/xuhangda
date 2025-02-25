/*
  Warnings:

  - A unique constraint covering the columns `[employee_id,attendance_date]` on the table `Attendance` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `org_id` to the `Attendance` table without a default value. This is not possible if the table is not empty.
  - Added the required column `overtime_hours` to the `Attendance` table without a default value. This is not possible if the table is not empty.
  - Added the required column `project_id` to the `Attendance` table without a default value. This is not possible if the table is not empty.
  - Added the required column `signStatus` to the `Attendance` table without a default value. This is not possible if the table is not empty.
  - Added the required column `overtime_multiple` to the `Organization` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "Attendance" DROP CONSTRAINT "Attendance_employee_id_fkey";

-- AlterTable
ALTER TABLE "Attendance" ADD COLUMN     "org_id" VARCHAR(50) NOT NULL,
ADD COLUMN     "overtime_hours" INTEGER NOT NULL,
ADD COLUMN     "project_id" VARCHAR(50) NOT NULL,
ADD COLUMN     "signStatus" VARCHAR(20) NOT NULL,
ALTER COLUMN "employee_id" SET DATA TYPE VARCHAR(50);

-- AlterTable
ALTER TABLE "Organization" ADD COLUMN     "overtime_multiple" DECIMAL(2,1) NOT NULL,
ADD COLUMN     "working_hours" INTEGER;

-- CreateIndex
CREATE UNIQUE INDEX "Attendance_employee_id_attendance_date_key" ON "Attendance"("employee_id", "attendance_date");

-- AddForeignKey
ALTER TABLE "Attendance" ADD CONSTRAINT "Attendance_employee_id_fkey" FOREIGN KEY ("employee_id") REFERENCES "Employee"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
