/*
  Warnings:

  - You are about to drop the column `goal` on the `User` table. All the data in the column will be lost.
  - Added the required column `goal` to the `HealthProfile` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "fitness-db-schema"."HealthProfile" ADD COLUMN     "goal" "fitness-db-schema"."FitnessGoalType" NOT NULL;

-- AlterTable
ALTER TABLE "fitness-db-schema"."User" DROP COLUMN "goal";
