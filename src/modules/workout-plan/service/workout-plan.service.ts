import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { CreateWorkoutPlanDtoType } from '../dto/create-workout-plan.dto';
import { UpdateWorkoutPlanDto } from '../dto/update-workout-plan.dto';
import { HttpService } from '@nestjs/axios';
import { catchError, firstValueFrom } from 'rxjs';
import { UserService } from '@user/service/user.service';
import {
  generatedWorkoutPlanSchema,
  workoutExerciceCandidatesSchema,
} from '../schema/workout-plan.schema';
import { WorkoutPlanGeneratorService } from './workout-plan-generator.service';
import { PrismaService } from '@infrastructure/prisma.infra';
import moment from 'moment';

@Injectable()
export class WorkoutPlanService {
  constructor(
    private readonly userService: UserService,
    private readonly prisma: PrismaService,
    private readonly workoutPlanGeneratorService: WorkoutPlanGeneratorService,
  ) {}
  async generate(id: string) {
    const workoutPlan = await this.prisma.workoutPlan.findFirst({
      where: { userId: id },
    });
    if (workoutPlan)
      throw new HttpException(
        'User already have a workout plan',
        HttpStatus.BAD_REQUEST,
      );

    const healthProfile = await this.userService.getHealthProfile(id);

    const generatedWorkoutPlan =
      await this.workoutPlanGeneratorService.generateWorkoutPlan(
        healthProfile.goal,
        healthProfile.fitnessExperience,
      );
    const generatedWorkoutPlanValidated =
      generatedWorkoutPlanSchema.parse(generatedWorkoutPlan);

    const newWorkoutPlan = await this.prisma.workoutPlan.create({
      data: {
        progress: 0,
        startDate: moment().add(1, 'days').toDate(), // plan should start tomorrow
        userId: id,
      },
    });
    await Promise.all(
      generatedWorkoutPlanValidated.map(async (workoutDay) => {
        const workoutPlanDay = await this.prisma.workoutPlanDay.create({
          data: {
            plannedDate: moment(newWorkoutPlan.startDate)
              .add(workoutDay.day, 'days')
              .toDate(),
            workoutPlanId: newWorkoutPlan.id,
          },
        });

        if (!workoutDay.exercices?.length) return;

        await Promise.all(
          workoutDay.exercices?.map((exercice) =>
            this.prisma.excercice.create({
              data: {
                workoutPlanDayId: workoutPlanDay.id,
                name: exercice.name,
                gifUrl: exercice.gifUrl,
                equipment: exercice.equipment,
                muscle: exercice.muscle,
                bodypart: exercice.bodypart,
                reps: exercice.reps,
                sets: exercice.sets,
                exerciseId: exercice.exerciseId,
                instructions: exercice.instructions,
              },
            }),
          ),
        );
      }),
    );
  }

  async findPlannedExercicesByDate(userId: string, plannedDate: Date) {
    const workoutPlan = await this.prisma.workoutPlan.findFirst({
      where: { userId },
      orderBy: {
        createdAt: 'desc',
      },
    }); // retrieve the latest workoutPlan
    console.log(
      workoutPlan,
      moment(plannedDate).hours(0).toDate(),
      moment(plannedDate).hours(24).toDate(),
    );
    if (!workoutPlan)
      throw new HttpException('WorkoutPlan Not Found', HttpStatus.BAD_REQUEST);
    const plannedWorkout = await this.prisma.workoutPlanDay.findFirst({
      where: {
        workoutPlanId: workoutPlan.id,
        plannedDate: {
          gte: moment(plannedDate).hours(0).toDate(),
          lt: moment(plannedDate).hours(24).toDate(),
        },
      },
      select: {
        Excercice: true,
      },
    });
    console.log(plannedWorkout);
    return plannedWorkout;
  }
  async getWorkoutPlans(coachId: string) {
    return await this.prisma.workoutPlan.findMany({
      where: { coachId },
      include: {
        
        WorkoutPlanDay: { include: { _count: true, Excercice: true } },
        subscription: true,
        User: true,
      },
    });
  }
  async createWorkoutPlan(
    coachId: string,
    createWorkoutPlanDto: CreateWorkoutPlanDtoType,
  ) {
    const newWorkoutPlan = await this.prisma.workoutPlan.create({
      data: {
        title: createWorkoutPlanDto.title,
        progress: 0,
        startDate: createWorkoutPlanDto.startDate, // plan should start tomorrow
        coachId: coachId,
      },
    });

    await Promise.all(
      createWorkoutPlanDto.workoutPlanDays.map(async (workoutDay, index) => {
        const workoutPlanDay = await this.prisma.workoutPlanDay.create({
          data: {
            plannedDate: moment(newWorkoutPlan.startDate)
              .add(index + 1, 'days')
              .toDate(),
            workoutPlanId: newWorkoutPlan.id,
          },
        });

        if (!workoutDay.exercises?.length) return;

        await Promise.all(
          workoutDay.exercises?.map((exercice) =>
            this.prisma.excercice.create({
              data: {
                workoutPlanDayId: workoutPlanDay.id,
                name: exercice.name,
                gifUrl: exercice.gifUrl,
                equipment: exercice.equipments,
                muscle: exercice.muscles,
                bodypart: exercice.bodyparts,
                reps: exercice.reps,
                sets: exercice.sets,
                exerciseId: exercice.exerciseId,
                instructions: exercice.instructions,
              },
            }),
          ),
        );
      }),
    );
  }

  async remove(id: string) {
    await this.prisma.workoutPlan.delete({ where: { id } });
  }
}
