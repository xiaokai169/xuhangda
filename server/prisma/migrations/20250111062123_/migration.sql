-- DropForeignKey
ALTER TABLE "Permission" DROP CONSTRAINT "FK_Permission_Menu";

-- DropForeignKey
ALTER TABLE "Permission" DROP CONSTRAINT "FK_Permission_Role";

-- AlterTable
ALTER TABLE "Project" ADD COLUMN     "Employee_id" TEXT;

-- AddForeignKey
ALTER TABLE "Permission" ADD CONSTRAINT "Permission_roleId_fkey" FOREIGN KEY ("roleId") REFERENCES "Role"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Permission" ADD CONSTRAINT "Permission_menuId_fkey" FOREIGN KEY ("menuId") REFERENCES "Menu"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
