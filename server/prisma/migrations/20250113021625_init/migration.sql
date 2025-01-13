/*
  Warnings:

  - You are about to drop the column `hobbies` on the `Employee` table. All the data in the column will be lost.
  - You are about to drop the column `language_ability` on the `Employee` table. All the data in the column will be lost.
  - You are about to drop the column `nationality` on the `Employee` table. All the data in the column will be lost.
  - You are about to drop the column `passport_number` on the `Employee` table. All the data in the column will be lost.
  - You are about to drop the column `project_id` on the `Employee` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Employee" DROP COLUMN "hobbies",
DROP COLUMN "language_ability",
DROP COLUMN "nationality",
DROP COLUMN "passport_number",
DROP COLUMN "project_id";

-- CreateTable
CREATE TABLE "projectToEmployee" (
    "id" TEXT NOT NULL,
    "project_id" TEXT NOT NULL,
    "employee_id" TEXT NOT NULL,

    CONSTRAINT "projectToEmployee_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "projectToEmployee" ADD CONSTRAINT "projectToEmployee_project_id_fkey" FOREIGN KEY ("project_id") REFERENCES "Project"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "projectToEmployee" ADD CONSTRAINT "projectToEmployee_employee_id_fkey" FOREIGN KEY ("employee_id") REFERENCES "Employee"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
