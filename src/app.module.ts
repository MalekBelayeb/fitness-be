import { Module } from '@nestjs/common';
import { AuthModule } from './modules/auth/auth.module';
import { UserController } from './modules/user/controller/user.controller';
import { UserService } from './modules/user/service/user.service';
import { UserModule } from './modules/user/user.module';
import { APP_INTERCEPTOR } from '@nestjs/core';
import { HTTPLoggingInterceptor } from './core/interceptors/http.logging.interceptors';
import { PrismaService } from './infrastructure/prisma.infra';
import { WorkoutPlanModule } from './modules/workout-plan/workout-plan.module';
import { NutritionPlanModule } from './modules/nutrition-plan/nutrition-plan.module';
import { MealModule } from './modules/meal/meal.module';
import { ExerciceModule } from './modules/exercice/exercice.module';
import { SubscriptionModule } from './modules/subscription/subscription.module';
import { CoachModule } from './modules/coach/coach.module';

@Module({
  imports: [
    AuthModule,
    UserModule,
    WorkoutPlanModule,
    NutritionPlanModule,
    MealModule,
    ExerciceModule,
    SubscriptionModule,
    CoachModule,
  ],
  controllers: [UserController],
  providers: [
    UserService,
    PrismaService,
    {
      provide: APP_INTERCEPTOR,
      useClass: HTTPLoggingInterceptor,
    },
  ],
})
export class AppModule {}
