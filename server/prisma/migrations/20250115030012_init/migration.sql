-- AddForeignKey
ALTER TABLE "Employee" ADD CONSTRAINT "Employee_employee_status_fkey" FOREIGN KEY ("employee_status") REFERENCES "Dictionary"("code") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Employee" ADD CONSTRAINT "Employee_employee_category_fkey" FOREIGN KEY ("employee_category") REFERENCES "Dictionary"("code") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Employee" ADD CONSTRAINT "Employee_position_code_fkey" FOREIGN KEY ("position_code") REFERENCES "Dictionary"("code") ON DELETE RESTRICT ON UPDATE CASCADE;
