import { Injectable } from '@nestjs/common';
import { FitnessExperienceType, FitnessGoalType } from 'generated/prisma';
import { workoutExerciceCandidatesSchema } from '../schema/workout-plan.schema';
import { workoutPlanCatalog } from '../schema/workout-plan.catalog';
import { catchError, firstValueFrom } from 'rxjs';
import { HttpService } from '@nestjs/axios';

@Injectable()
export class WorkoutPlanGeneratorService {
  constructor(private readonly httpService: HttpService) {}
  async generateWorkoutPlan(
    goal: FitnessGoalType,
    fitnessExperience: FitnessExperienceType,
  ) {
    const workoutPlan = workoutPlanCatalog.find(
      (item) => item.difficulty === fitnessExperience && item.goal === goal,
    );
    if (!workoutPlan) return;
    return await Promise.all(
      workoutPlan.plan.map(async (day) => {
        if (!day.exercices) {
          return day;
        }
        const updatedExercices = await Promise.all(
          day.exercices.map(async (exercice) => {
            const { data } = await firstValueFrom(
              this.httpService
                .get(
                  `http://localhost/api/v1/exercises/filter?offset=0&limit=100&muscles=${exercice.muscle}&equipment=${exercice.equipment}&bodyParts=${exercice.bodypart}`,
                )
                .pipe(
                  catchError((error) => {
                    throw error;
                  }),
                ),
            );
            const workoutExerciceCandidates =
              workoutExerciceCandidatesSchema.parse(data.data);
            if (workoutExerciceCandidates.length) {
              const { exerciseId, name, gifUrl, instructions } =
                workoutExerciceCandidates[
                  Math.floor(Math.random() * workoutExerciceCandidates.length)
                ];
              return {
                ...exercice,
                exerciseId,
                name,
                gifUrl,
                instructions,
              };
            }
            return exercice;
          }),
        );

        return {
          ...day,
          exercices: updatedExercices,
        };
      }),
    );
  }
}
