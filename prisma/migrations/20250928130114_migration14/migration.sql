-- DropForeignKey
ALTER TABLE "fitness-db-schema"."Excercice" DROP CONSTRAINT "Excercice_workoutPlanDayId_fkey";

-- DropForeignKey
ALTER TABLE "fitness-db-schema"."WorkoutPlanDay" DROP CONSTRAINT "WorkoutPlanDay_workoutPlanId_fkey";

-- AddForeignKey
ALTER TABLE "fitness-db-schema"."WorkoutPlanDay" ADD CONSTRAINT "WorkoutPlanDay_workoutPlanId_fkey" FOREIGN KEY ("workoutPlanId") REFERENCES "fitness-db-schema"."WorkoutPlan"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "fitness-db-schema"."Excercice" ADD CONSTRAINT "Excercice_workoutPlanDayId_fkey" FOREIGN KEY ("workoutPlanDayId") REFERENCES "fitness-db-schema"."WorkoutPlanDay"("id") ON DELETE CASCADE ON UPDATE CASCADE;
