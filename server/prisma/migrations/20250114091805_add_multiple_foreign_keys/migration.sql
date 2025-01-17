/*
  Warnings:

  - You are about to drop the column `company_id` on the `Employee` table. All the data in the column will be lost.
  - You are about to drop the column `position` on the `Employee` table. All the data in the column will be lost.
  - You are about to drop the `company` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `org_id` to the `Employee` table without a default value. This is not possible if the table is not empty.
  - Added the required column `position_code` to the `Employee` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "Project" DROP CONSTRAINT "FK_Project_company";

-- AlterTable
ALTER TABLE "Employee" DROP COLUMN "company_id",
DROP COLUMN "position",
ADD COLUMN     "org_id" VARCHAR(50) NOT NULL,
ADD COLUMN     "position_code" VARCHAR(20) NOT NULL,
ALTER COLUMN "hire_date" SET DATA TYPE VARCHAR(30),
ALTER COLUMN "contract_start_date" DROP NOT NULL,
ALTER COLUMN "employee_number" DROP NOT NULL,
ALTER COLUMN "recruitment_channel" DROP NOT NULL;

-- DropTable
DROP TABLE "company";

-- AddForeignKey
ALTER TABLE "Employee" ADD CONSTRAINT "Employee_org_id_fkey" FOREIGN KEY ("org_id") REFERENCES "Organization"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Employee" ADD CONSTRAINT "Employee_position_code_fkey" FOREIGN KEY ("position_code") REFERENCES "Dictionary"("code") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "Employee" ADD CONSTRAINT "Employee_employee_status_fkey" FOREIGN KEY ("employee_status") REFERENCES "Dictionary"("code") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "Employee" ADD CONSTRAINT "Employee_employee_category_fkey" FOREIGN KEY ("employee_category") REFERENCES "Dictionary"("code") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "Project" ADD CONSTRAINT "Project_company_id_fkey" FOREIGN KEY ("company_id") REFERENCES "Organization"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;
