/*
  Warnings:

  - You are about to drop the column `planId` on the `WorkoutPlan` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[userId]` on the table `HealthProfile` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `level` to the `WorkoutPlan` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "fitness-db-schema"."WorkoutLevelType" AS ENUM ('beginner', 'intermediate', 'advanced');

-- AlterTable
ALTER TABLE "fitness-db-schema"."WorkoutPlan" DROP COLUMN "planId",
ADD COLUMN     "level" "fitness-db-schema"."WorkoutLevelType" NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "HealthProfile_userId_key" ON "fitness-db-schema"."HealthProfile"("userId");
