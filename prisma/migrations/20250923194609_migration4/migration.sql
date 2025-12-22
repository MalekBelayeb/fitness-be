/*
  Warnings:

  - Added the required column `goal` to the `User` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "fitness-db-schema"."FitnessGoalType" AS ENUM ('weight_loss', 'muscle_gain', 'maintenance', 'endurance');

-- AlterTable
ALTER TABLE "fitness-db-schema"."User" ADD COLUMN     "goal" "fitness-db-schema"."FitnessGoalType" NOT NULL;
