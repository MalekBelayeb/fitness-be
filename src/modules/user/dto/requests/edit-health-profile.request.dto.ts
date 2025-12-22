import { ApiProperty } from '@nestjs/swagger';
import {
  ActivityLevelType,
  DietPreferencesType,
  FitnessExperienceType,
  FitnessGoalType,
  HealthConditionType,
} from 'generated/prisma';
import { z } from 'zod';

export const editHealthProfileRequestDtoSchema = z.object({
  weightInKg: z.number(),
  heightInCm: z.number(),
  activityLevel: z.enum(ActivityLevelType),
  dietPreference: z.enum(DietPreferencesType),
  healthCondition: z.enum(HealthConditionType).optional(),
  fitnessExperience: z.enum(FitnessExperienceType),
  goal: z.enum(FitnessGoalType),
});

export type EditHealthProfileRequestDtoType = z.infer<
  typeof editHealthProfileRequestDtoSchema
>;

// swagger doc
export class EditHealthProfileApiBody {
  @ApiProperty({ example: '75' })
  weightInKg: number;
  @ApiProperty({ example: '180' })
  heightInCm: number;
  @ApiProperty({ example: 'moderate' })
  activityLevel: string;
  @ApiProperty({ example: 'vegan' })
  dietPreference: string;
  @ApiProperty({ example: 'hypertension' })
  healthCondition: string;
  @ApiProperty({ example: 'intermediate' })
  fitnessExperience: string;
  @ApiProperty({ example: 'weight_loss' })
  goal: string;
}
