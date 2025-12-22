/*
  Warnings:

  - The values [maintenance] on the enum `FitnessGoalType` will be removed. If these variants are still used in the database, this will fail.
  - You are about to alter the column `bmi` on the `HealthProfile` table. The data in that column could be lost. The data in that column will be cast from `Decimal(65,30)` to `DoublePrecision`.
  - You are about to alter the column `bmr` on the `HealthProfile` table. The data in that column could be lost. The data in that column will be cast from `Decimal(65,30)` to `DoublePrecision`.
  - You are about to alter the column `heightInCm` on the `HealthProfile` table. The data in that column could be lost. The data in that column will be cast from `Decimal(65,30)` to `DoublePrecision`.
  - You are about to alter the column `tdee` on the `HealthProfile` table. The data in that column could be lost. The data in that column will be cast from `Decimal(65,30)` to `DoublePrecision`.
  - You are about to alter the column `weightInKg` on the `HealthProfile` table. The data in that column could be lost. The data in that column will be cast from `Decimal(65,30)` to `DoublePrecision`.
  - You are about to alter the column `calorie` on the `Meal` table. The data in that column could be lost. The data in that column will be cast from `Decimal(65,30)` to `DoublePrecision`.
  - Added the required column `reps` to the `Excercice` table without a default value. This is not possible if the table is not empty.
  - Added the required column `sets` to the `Excercice` table without a default value. This is not possible if the table is not empty.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "fitness-db-schema"."FitnessGoalType_new" AS ENUM ('weight_loss', 'muscle_gain', 'endurance');
ALTER TABLE "fitness-db-schema"."HealthProfile" ALTER COLUMN "goal" TYPE "fitness-db-schema"."FitnessGoalType_new" USING ("goal"::text::"fitness-db-schema"."FitnessGoalType_new");
ALTER TYPE "fitness-db-schema"."FitnessGoalType" RENAME TO "FitnessGoalType_old";
ALTER TYPE "fitness-db-schema"."FitnessGoalType_new" RENAME TO "FitnessGoalType";
DROP TYPE "fitness-db-schema"."FitnessGoalType_old";
COMMIT;

-- AlterTable
ALTER TABLE "fitness-db-schema"."Excercice" ADD COLUMN     "reps" INTEGER NOT NULL,
ADD COLUMN     "sets" INTEGER NOT NULL;

-- AlterTable
ALTER TABLE "fitness-db-schema"."HealthProfile" ALTER COLUMN "bmi" SET DATA TYPE DOUBLE PRECISION,
ALTER COLUMN "bmr" SET DATA TYPE DOUBLE PRECISION,
ALTER COLUMN "heightInCm" SET DATA TYPE DOUBLE PRECISION,
ALTER COLUMN "tdee" SET DATA TYPE DOUBLE PRECISION,
ALTER COLUMN "weightInKg" SET DATA TYPE DOUBLE PRECISION;

-- AlterTable
ALTER TABLE "fitness-db-schema"."Meal" ALTER COLUMN "calorie" SET DATA TYPE DOUBLE PRECISION;
