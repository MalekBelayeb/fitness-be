import { FitnessGoalType, WorkoutLevelType } from 'generated/prisma';
import { z } from 'zod';

const bodyPartEnumSchema = z.enum([
  'neck',
  'lower arms',
  'shoulders',
  'cardio',
  'upper arms',
  'chest',
  'lower legs',
  'back',
  'upper legs',
  'waist',
]);

export type BodyPartType = z.infer<typeof bodyPartEnumSchema>;

const muscleEnumSchema = z.enum([
  'shins',
  'hands',
  'sternocleidomastoid',
  'soleus',
  'inner thighs',
  'lower abs',
  'grip muscles',
  'abdominals',
  'wrist extensors',
  'wrist flexors',
  'latissimus dorsi',
  'upper chest',
  'rotator cuff',
  'wrists',
  'groin',
  'brachialis',
  'deltoids',
  'feet',
  'ankles',
  'trapezius',
  'rear deltoids',
  'chest',
  'quadriceps',
  'back',
  'core',
  'shoulders',
  'ankle stabilizers',
  'rhomboids',
  'obliques',
  'lower back',
  'hip flexors',
  'levator scapulae',
  'abductors',
  'serratus anterior',
  'traps',
  'forearms',
  'delts',
  'biceps',
  'upper back',
  'spine',
  'cardiovascular system',
  'triceps',
  'adductors',
  'hamstrings',
  'glutes',
  'pectorals',
  'calves',
  'lats',
  'quads',
  'abs',
]);

export type MuscleType = z.infer<typeof muscleEnumSchema>;

const equipmentEnumSchema = z.enum([
  'stepmill machine',
  'elliptical machine',
  'trap bar',
  'tire',
  'stationary bike',
  'wheel roller',
  'smith machine',
  'hammer',
  'skierg machine',
  'roller',
  'resistance band',
  'band',
  'bosu ball',
  'weighted',
  'olympic barbell',
  'kettlebell',
  'upper body ergometer',
  'sled machine',
  'ez barbell',
  'dumbbell',
  'rope',
  'barbell',
  'stability ball',
  'medicine ball',
  'assisted',
  'leverage machine',
  'cable',
  'body weight',
]);
export type EquipmentType = z.infer<typeof equipmentEnumSchema>;

export const workoutExerciceCandidateSchema = z.object({
  exerciseId: z.string(),
  name: z.string(),
  gifUrl: z.string(),
  targetMuscles: z.array(muscleEnumSchema),
  bodyParts: z.array(bodyPartEnumSchema),
  equipments: z.array(equipmentEnumSchema),
  secondaryMuscles: z.array(muscleEnumSchema),
  instructions: z.array(z.string()),
});

export type WorkoutExerciceCandidateType = z.infer<
  typeof workoutExerciceCandidateSchema
>;

export const workoutExerciceCandidatesSchema = z.array(
  workoutExerciceCandidateSchema,
);

export type WorkoutExerciceCandidatesType = z.infer<
  typeof workoutExerciceCandidatesSchema
>;

const excerciceWorkoutSchema = z.object({
  equipment: equipmentEnumSchema,
  muscle: muscleEnumSchema,
  bodypart: bodyPartEnumSchema,
  reps: z.number(),
  sets: z.number(),
});

const workoutPlanItemSchema = z.object({
  day: z.number(),
  exercices: z.array(excerciceWorkoutSchema).nullable(),
});

export const workoutCatalogItemSchema = z.object({
  difficulty: z.enum(WorkoutLevelType),
  goal: z.enum(FitnessGoalType),
  plan: z.array(workoutPlanItemSchema),
});

export type WorkoutCatalogItemType = z.infer<typeof workoutCatalogItemSchema>;
const generatedExcerciceWorkoutSchema = excerciceWorkoutSchema.extend({
  exerciseId: z.string(),
  name: z.string(),
  gifUrl: z.string(),
  instructions: z.array(z.string()),
});

export const generatedWorkoutPlanSchema = z.array(
  z.object({
    day: z.number(),
    exercices: z.array(generatedExcerciceWorkoutSchema).nullable(),
  }),
);
export type GeneratedWorkoutPlanType = z.infer<
  typeof generatedWorkoutPlanSchema
>;
