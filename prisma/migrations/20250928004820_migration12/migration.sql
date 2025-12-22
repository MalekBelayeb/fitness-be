/*
  Warnings:

  - You are about to drop the column `description` on the `Excercice` table. All the data in the column will be lost.
  - You are about to drop the column `foodItems` on the `Excercice` table. All the data in the column will be lost.
  - You are about to drop the column `startDate` on the `Excercice` table. All the data in the column will be lost.
  - You are about to drop the column `title` on the `Excercice` table. All the data in the column will be lost.
  - You are about to drop the column `workoutPlanId` on the `Excercice` table. All the data in the column will be lost.
  - You are about to drop the column `level` on the `WorkoutPlan` table. All the data in the column will be lost.
  - Added the required column `bodypart` to the `Excercice` table without a default value. This is not possible if the table is not empty.
  - Added the required column `equipment` to the `Excercice` table without a default value. This is not possible if the table is not empty.
  - Added the required column `exerciseId` to the `Excercice` table without a default value. This is not possible if the table is not empty.
  - Added the required column `gifUrl` to the `Excercice` table without a default value. This is not possible if the table is not empty.
  - Added the required column `muscle` to the `Excercice` table without a default value. This is not possible if the table is not empty.
  - Added the required column `name` to the `Excercice` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "fitness-db-schema"."Excercice" DROP CONSTRAINT "Excercice_workoutPlanId_fkey";

-- AlterTable
ALTER TABLE "fitness-db-schema"."Excercice" DROP COLUMN "description",
DROP COLUMN "foodItems",
DROP COLUMN "startDate",
DROP COLUMN "title",
DROP COLUMN "workoutPlanId",
ADD COLUMN     "bodypart" TEXT NOT NULL,
ADD COLUMN     "equipment" TEXT NOT NULL,
ADD COLUMN     "exerciseId" TEXT NOT NULL,
ADD COLUMN     "gifUrl" TEXT NOT NULL,
ADD COLUMN     "instructions" TEXT[],
ADD COLUMN     "muscle" TEXT NOT NULL,
ADD COLUMN     "name" TEXT NOT NULL,
ADD COLUMN     "subscriptionId" TEXT,
ADD COLUMN     "workoutPlanDayId" TEXT;

-- AlterTable
ALTER TABLE "fitness-db-schema"."WorkoutPlan" DROP COLUMN "level";

-- CreateTable
CREATE TABLE "fitness-db-schema"."WorkoutPlanDay" (
    "id" TEXT NOT NULL,
    "plannedDate" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "workoutPlanId" TEXT,

    CONSTRAINT "WorkoutPlanDay_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "fitness-db-schema"."WorkoutPlanDay" ADD CONSTRAINT "WorkoutPlanDay_workoutPlanId_fkey" FOREIGN KEY ("workoutPlanId") REFERENCES "fitness-db-schema"."WorkoutPlan"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "fitness-db-schema"."Excercice" ADD CONSTRAINT "Excercice_workoutPlanDayId_fkey" FOREIGN KEY ("workoutPlanDayId") REFERENCES "fitness-db-schema"."WorkoutPlanDay"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "fitness-db-schema"."Excercice" ADD CONSTRAINT "Excercice_subscriptionId_fkey" FOREIGN KEY ("subscriptionId") REFERENCES "fitness-db-schema"."Subscription"("id") ON DELETE SET NULL ON UPDATE CASCADE;
