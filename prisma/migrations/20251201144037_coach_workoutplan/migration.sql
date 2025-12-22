-- AlterTable
ALTER TABLE "fitness-db-schema"."WorkoutPlan" ADD COLUMN     "coachId" TEXT;

-- AddForeignKey
ALTER TABLE "fitness-db-schema"."WorkoutPlan" ADD CONSTRAINT "WorkoutPlan_coachId_fkey" FOREIGN KEY ("coachId") REFERENCES "fitness-db-schema"."Coach"("id") ON DELETE SET NULL ON UPDATE CASCADE;
