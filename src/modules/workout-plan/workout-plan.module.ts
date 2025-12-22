import { Module } from '@nestjs/common';
import { WorkoutPlanService } from './service/workout-plan.service';
import { WorkoutPlanController } from './workout-plan.controller';
import { HttpModule } from '@nestjs/axios';
import { UserService } from '@user/service/user.service';
import { PrismaService } from '@infrastructure/prisma.infra';
import { WorkoutPlanGeneratorService } from './service/workout-plan-generator.service';

@Module({
  imports: [HttpModule],
  controllers: [WorkoutPlanController],
  providers: [WorkoutPlanService, UserService, PrismaService, WorkoutPlanGeneratorService],
})
export class WorkoutPlanModule {}
