-- DropForeignKey
ALTER TABLE "fitness-db-schema"."NutritionPlan" DROP CONSTRAINT "NutritionPlan_subscriptionId_fkey";

-- DropForeignKey
ALTER TABLE "fitness-db-schema"."WorkoutPlan" DROP CONSTRAINT "WorkoutPlan_subscriptionId_fkey";

-- AlterTable
ALTER TABLE "fitness-db-schema"."NutritionPlan" ALTER COLUMN "subscriptionId" DROP NOT NULL;

-- AlterTable
ALTER TABLE "fitness-db-schema"."WorkoutPlan" ALTER COLUMN "subscriptionId" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "fitness-db-schema"."WorkoutPlan" ADD CONSTRAINT "WorkoutPlan_subscriptionId_fkey" FOREIGN KEY ("subscriptionId") REFERENCES "fitness-db-schema"."Subscription"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "fitness-db-schema"."NutritionPlan" ADD CONSTRAINT "NutritionPlan_subscriptionId_fkey" FOREIGN KEY ("subscriptionId") REFERENCES "fitness-db-schema"."Subscription"("id") ON DELETE SET NULL ON UPDATE CASCADE;
