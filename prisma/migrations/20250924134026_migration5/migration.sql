/*
  Warnings:

  - You are about to drop the column `height` on the `HealthProfile` table. All the data in the column will be lost.
  - You are about to drop the column `weight` on the `HealthProfile` table. All the data in the column will be lost.
  - You are about to drop the column `planId` on the `NutritionPlan` table. All the data in the column will be lost.
  - You are about to drop the `Plan` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `activityLevel` to the `HealthProfile` table without a default value. This is not possible if the table is not empty.
  - Added the required column `bmi` to the `HealthProfile` table without a default value. This is not possible if the table is not empty.
  - Added the required column `bmr` to the `HealthProfile` table without a default value. This is not possible if the table is not empty.
  - Added the required column `fitnessExperience` to the `HealthProfile` table without a default value. This is not possible if the table is not empty.
  - Added the required column `heightInCm` to the `HealthProfile` table without a default value. This is not possible if the table is not empty.
  - Added the required column `tdee` to the `HealthProfile` table without a default value. This is not possible if the table is not empty.
  - Added the required column `weightInKg` to the `HealthProfile` table without a default value. This is not possible if the table is not empty.
  - Added the required column `subscriptionId` to the `NutritionPlan` table without a default value. This is not possible if the table is not empty.
  - Added the required column `subscriptionId` to the `WorkoutPlan` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "fitness-db-schema"."ActivityLevelType" AS ENUM ('sedentary', 'light', 'moderate', 'very_active');

-- CreateEnum
CREATE TYPE "fitness-db-schema"."DietPreferencesType" AS ENUM ('vegan', 'keto');

-- CreateEnum
CREATE TYPE "fitness-db-schema"."HealthConditionType" AS ENUM ('diabetes', 'hypertension', 'injuries');

-- CreateEnum
CREATE TYPE "fitness-db-schema"."FitnessExperienceType" AS ENUM ('beginner', 'intermediate', 'advanced');

-- AlterEnum
ALTER TYPE "fitness-db-schema"."NutritionPlanType" ADD VALUE 'snack';

-- DropForeignKey
ALTER TABLE "fitness-db-schema"."NutritionPlan" DROP CONSTRAINT "NutritionPlan_planId_fkey";

-- DropForeignKey
ALTER TABLE "fitness-db-schema"."Plan" DROP CONSTRAINT "Plan_subscriptionId_fkey";

-- DropForeignKey
ALTER TABLE "fitness-db-schema"."Plan" DROP CONSTRAINT "Plan_userId_fkey";

-- DropForeignKey
ALTER TABLE "fitness-db-schema"."WorkoutPlan" DROP CONSTRAINT "WorkoutPlan_planId_fkey";

-- AlterTable
ALTER TABLE "fitness-db-schema"."HealthProfile" DROP COLUMN "height",
DROP COLUMN "weight",
ADD COLUMN     "activityLevel" "fitness-db-schema"."ActivityLevelType" NOT NULL,
ADD COLUMN     "bmi" DECIMAL(65,30) NOT NULL,
ADD COLUMN     "bmr" DECIMAL(65,30) NOT NULL,
ADD COLUMN     "dietPreference" "fitness-db-schema"."DietPreferencesType",
ADD COLUMN     "fitnessExperience" "fitness-db-schema"."FitnessExperienceType" NOT NULL,
ADD COLUMN     "healthCondition" "fitness-db-schema"."HealthConditionType",
ADD COLUMN     "heightInCm" DECIMAL(65,30) NOT NULL,
ADD COLUMN     "tdee" DECIMAL(65,30) NOT NULL,
ADD COLUMN     "weightInKg" DECIMAL(65,30) NOT NULL;

-- AlterTable
ALTER TABLE "fitness-db-schema"."NutritionPlan" DROP COLUMN "planId",
ADD COLUMN     "subscriptionId" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "fitness-db-schema"."WorkoutPlan" ADD COLUMN     "subscriptionId" TEXT NOT NULL;

-- DropTable
DROP TABLE "fitness-db-schema"."Plan";

-- AddForeignKey
ALTER TABLE "fitness-db-schema"."WorkoutPlan" ADD CONSTRAINT "WorkoutPlan_subscriptionId_fkey" FOREIGN KEY ("subscriptionId") REFERENCES "fitness-db-schema"."Subscription"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "fitness-db-schema"."NutritionPlan" ADD CONSTRAINT "NutritionPlan_subscriptionId_fkey" FOREIGN KEY ("subscriptionId") REFERENCES "fitness-db-schema"."Subscription"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
