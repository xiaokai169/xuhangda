/*
  Warnings:

  - Added the required column `name` to the `Dictionary` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Dictionary" ADD COLUMN     "name" VARCHAR(50) NOT NULL;

-- CreateTable
CREATE TABLE "DictionaryType" (
    "id" SERIAL NOT NULL,
    "name" VARCHAR(30) NOT NULL,
    "code" VARCHAR(30) NOT NULL,
    "sort" VARCHAR(100) NOT NULL,
    "is_del" VARCHAR(20) NOT NULL,
    "is_enabled" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "DictionaryType_pkey" PRIMARY KEY ("id")
);
