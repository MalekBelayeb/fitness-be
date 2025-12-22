import {
  ActivityLevelType,
  DietPreferencesType,
  FitnessExperienceType,
  FitnessGoalType,
  HealthConditionType,
} from 'generated/prisma';
import { z } from 'zod';

export const editHealthProfileResponseDtoSchema = z.object({
  userId: z.string(),
  bmi: z.number(),
  bmr: z.number(),
  tdee: z.number(),
  weightInKg: z.number(),
  heightInCm: z.number(),
  activityLevel: z.enum(ActivityLevelType),
  dietPreference: z.enum(DietPreferencesType).optional().nullable(),
  healthCondition: z.enum(HealthConditionType).optional().nullable(),
  fitnessExperience: z.enum(FitnessExperienceType),
  goal: z.enum(FitnessGoalType),
});

export type EditHealthProfileResponseDtoType = z.infer<
  typeof editHealthProfileResponseDtoSchema
>;
