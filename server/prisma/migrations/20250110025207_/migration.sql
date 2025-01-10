/*
  Warnings:

  - You are about to drop the column `file_path` on the `Company` table. All the data in the column will be lost.
  - You are about to drop the column `dict_key` on the `Dictionary` table. All the data in the column will be lost.
  - You are about to drop the column `dict_type` on the `Dictionary` table. All the data in the column will be lost.
  - You are about to drop the column `dict_value` on the `Dictionary` table. All the data in the column will be lost.
  - You are about to drop the column `is_del` on the `Dictionary` table. All the data in the column will be lost.
  - The primary key for the `Permission` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - A unique constraint covering the columns `[code]` on the table `Dictionary` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[id]` on the table `Permission` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `code` to the `Dictionary` table without a default value. This is not possible if the table is not empty.
  - Added the required column `type` to the `Dictionary` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "Permission" DROP CONSTRAINT "Permission_menuId_fkey";

-- DropForeignKey
ALTER TABLE "Permission" DROP CONSTRAINT "Permission_roleId_fkey";

-- AlterTable
ALTER TABLE "Company" DROP COLUMN "file_path";

-- AlterTable
ALTER TABLE "Dictionary" DROP COLUMN "dict_key",
DROP COLUMN "dict_type",
DROP COLUMN "dict_value",
DROP COLUMN "is_del",
ADD COLUMN     "code" VARCHAR(30) NOT NULL,
ADD COLUMN     "sort" VARCHAR(30),
ADD COLUMN     "type" VARCHAR(30) NOT NULL,
ALTER COLUMN "is_enabled" DROP DEFAULT,
ALTER COLUMN "is_enabled" SET DATA TYPE VARCHAR(20),
ALTER COLUMN "name" SET DATA TYPE VARCHAR(100);

-- AlterTable
ALTER TABLE "Permission" DROP CONSTRAINT "Permission_pkey",
ALTER COLUMN "roleId" SET DATA TYPE VARCHAR,
ALTER COLUMN "menuId" SET DATA TYPE VARCHAR;

-- CreateTable
CREATE TABLE "attachment" (
    "id" SERIAL NOT NULL,
    "name" VARCHAR(100) NOT NULL,
    "path" VARCHAR(100) NOT NULL,
    "company_id " INTEGER NOT NULL,
    "createdAt" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "attachment_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Dictionary_code_key" ON "Dictionary"("code");

-- CreateIndex
CREATE UNIQUE INDEX "Permission_id_key" ON "Permission"("id");

-- AddForeignKey
ALTER TABLE "Dictionary" ADD CONSTRAINT "dictType" FOREIGN KEY ("type") REFERENCES "DictionaryType"("code") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "Permission" ADD CONSTRAINT "FK_Permission_Menu" FOREIGN KEY ("menuId") REFERENCES "Menu"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "Permission" ADD CONSTRAINT "FK_Permission_Role" FOREIGN KEY ("roleId") REFERENCES "Role"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;
