/*
  Warnings:

  - You are about to drop the column `imc` on the `HealthProfile` table. All the data in the column will be lost.

*/
-- AlterEnum
ALTER TYPE "fitness-db-schema"."ActivityLevelType" ADD VALUE 'extra_active';

-- AlterTable
ALTER TABLE "fitness-db-schema"."HealthProfile" DROP COLUMN "imc";
