/*
  Warnings:

  - You are about to drop the column `sleepHoursAvg` on the `HealthProfile` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "fitness-db-schema"."HealthProfile" DROP COLUMN "sleepHoursAvg",
ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;
