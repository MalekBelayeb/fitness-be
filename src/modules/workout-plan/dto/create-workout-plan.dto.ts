import z from 'zod';

export const exerciceDtoSchema = z.object({
  name: z.string(),
  gifUrl: z.string(),
  equipments: z.string(),
  muscles: z.string(),
  bodyparts: z.string(),
  reps: z.coerce.number(),
  sets: z.coerce.number(),
  exerciseId: z.string(),
  instructions: z.array(z.string()),
});

export const workoutPlanDayDtoSchema = z.object({
  exercises: z.array(exerciceDtoSchema),
});
export const createWorkoutPlanDtoSchema = z.object({
  title: z.string(),
  startDate: z.coerce.date(),
  workoutPlanDays: z.array(workoutPlanDayDtoSchema),
});

export type CreateWorkoutPlanDtoType = z.infer<
  typeof createWorkoutPlanDtoSchema
>;
