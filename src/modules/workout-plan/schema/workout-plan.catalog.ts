import { WorkoutCatalogItemType } from './workout-plan.schema';

export const workoutPlanCatalog: WorkoutCatalogItemType[] = [
  {
    difficulty: 'beginner',
    goal: 'weight_loss',
    plan: [
      {
        day: 1,
        exercices: null,
      },
      {
        day: 2,
        exercices: [
          {
            equipment: 'stationary bike',
            muscle: 'cardiovascular system',
            bodypart: 'cardio',
            reps: 2,
            sets: 3,
          },
          {
            equipment: 'elliptical machine',
            muscle: 'cardiovascular system',
            bodypart: 'cardio',
            reps: 2,
            sets: 3,
          },
        ],
      },
      {
        day: 3,
        exercices: null,
      },
      {
        day: 4,
        exercices: null,
      },
      {
        day: 5,
        exercices: [
          {
            equipment: 'rope',
            muscle: 'cardiovascular system',
            bodypart: 'cardio',
            reps: 10,
            sets: 3,
          },
          {
            equipment: 'elliptical machine',
            muscle: 'cardiovascular system',
            bodypart: 'cardio',
            reps: 2,
            sets: 3,
          },
        ],
      },
      {
        day: 6,
        exercices: null,
      },
      {
        day: 7,
        exercices: null,
      },
    ],
  },
  {
    difficulty: 'beginner',
    goal: 'muscle_gain',
    plan: [
      {
        day: 1,
        exercices: null,
      },
      {
        day: 2,
        exercices: [
          {
            equipment: 'weighted',
            muscle: 'delts',
            bodypart: 'shoulders',
            reps: 12,
            sets: 3,
          },
          {
            equipment: 'weighted',
            muscle: 'pectorals',
            bodypart: 'chest',
            reps: 12,
            sets: 3,
          },
        ],
      },
      {
        day: 3,
        exercices: null,
      },
      {
        day: 4,
        exercices: null,
      },
      {
        day: 5,
        exercices: [
          {
            equipment: 'weighted',
            muscle: 'delts',
            bodypart: 'shoulders',
            reps: 12,
            sets: 3,
          },
          {
            equipment: 'smith machine',
            muscle: 'pectorals',
            bodypart: 'chest',
            reps: 12,
            sets: 3,
          },
        ],
      },
      {
        day: 6,
        exercices: null,
      },
      {
        day: 7,
        exercices: null,
      },
    ],
  },
  {
    difficulty: 'beginner',
    goal: 'endurance',
    plan: [
      {
        day: 1,
        exercices: null,
      },
      {
        day: 2,
        exercices: [
          {
            equipment: 'weighted',
            muscle: 'abs',
            bodypart: 'waist',
            reps: 12,
            sets: 3,
          },
          {
            equipment: 'weighted',
            muscle: 'abs',
            bodypart: 'waist',
            reps: 12,
            sets: 3,
          },
        ],
      },
      {
        day: 3,
        exercices: null,
      },
      {
        day: 4,
        exercices: null,
      },
      {
        day: 5,
        exercices: [
          {
            equipment: 'weighted',
            muscle: 'abs',
            bodypart: 'waist',
            reps: 12,
            sets: 3,
          },
          {
            equipment: 'weighted',
            muscle: 'abs',
            bodypart: 'waist',
            reps: 12,
            sets: 3,
          },
        ],
      },
      {
        day: 6,
        exercices: null,
      },
      {
        day: 7,
        exercices: null,
      },
    ],
  },
  {
    difficulty: 'intermediate',
    goal: 'weight_loss',
    plan: [
      {
        day: 1,
        exercices: null,
      },
      {
        day: 2,
        exercices: [
          {
            equipment: 'dumbbell',
            muscle: 'cardiovascular system',
            bodypart: 'cardio',
            reps: 13,
            sets: 5,
          },
          {
            equipment: 'leverage machine',
            muscle: 'cardiovascular system',
            bodypart: 'cardio',
            reps: 13,
            sets: 5,
          },
        ],
      },
      {
        day: 3,
        exercices: null,
      },
      {
        day: 4,
        exercices: [
          {
            equipment: 'dumbbell',
            muscle: 'cardiovascular system',
            bodypart: 'cardio',
            reps: 13,
            sets: 5,
          },
          {
            equipment: 'leverage machine',
            muscle: 'cardiovascular system',
            bodypart: 'cardio',
            reps: 13,
            sets: 5,
          },
        ],
      },
      {
        day: 5,
        exercices: null,
      },
      {
        day: 6,
        exercices: [
          {
            equipment: 'dumbbell',
            muscle: 'cardiovascular system',
            bodypart: 'cardio',
            reps: 13,
            sets: 5,
          },
          {
            equipment: 'leverage machine',
            muscle: 'cardiovascular system',
            bodypart: 'cardio',
            reps: 13,
            sets: 5,
          },
        ],
      },
      {
        day: 7,
        exercices: null,
      },
    ],
  },
  {
    difficulty: 'intermediate',
    goal: 'muscle_gain',
    plan: [
      {
        day: 1,
        exercices: null,
      },
      {
        day: 2,
        exercices: [
          {
            equipment: 'weighted',
            muscle: 'triceps',
            bodypart: 'upper arms',
            reps: 13,
            sets: 5,
          },
          {
            equipment: 'weighted',
            muscle: 'glutes',
            bodypart: 'upper legs',
            reps: 13,
            sets: 5,
          },
        ],
      },
      {
        day: 3,
        exercices: null,
      },
      {
        day: 4,
        exercices: [
          {
            equipment: 'weighted',
            muscle: 'biceps',
            bodypart: 'upper arms',
            reps: 13,
            sets: 5,
          },
          {
            equipment: 'weighted',
            muscle: 'quads',
            bodypart: 'upper legs',
            reps: 13,
            sets: 5,
          },
        ],
      },
      {
        day: 5,
        exercices: null,
      },
      {
        day: 6,
        exercices: [
          {
            equipment: 'weighted',
            muscle: 'abs',
            bodypart: 'waist',
            reps: 13,
            sets: 5,
          },
          {
            equipment: 'weighted',
            muscle: 'glutes',
            bodypart: 'upper legs',
            reps: 13,
            sets: 5,
          },
        ],
      },
      {
        day: 7,
        exercices: null,
      },
    ],
  },
  {
    difficulty: 'intermediate',
    goal: 'endurance',
    plan: [
      {
        day: 1,
        exercices: null,
      },
      {
        day: 2,
        exercices: [
          {
            equipment: 'weighted',
            muscle: 'delts',
            bodypart: 'shoulders',
            reps: 13,
            sets: 5,
          },
          {
            equipment: 'band',
            muscle: 'abs',
            bodypart: 'waist',
            reps: 13,
            sets: 5,
          },
        ],
      },
      {
        day: 3,
        exercices: null,
      },
      {
        day: 4,
        exercices: [
          {
            equipment: 'band',
            muscle: 'pectorals',
            bodypart: 'chest',
            reps: 13,
            sets: 5,
          },
          {
            equipment: 'band',
            muscle: 'abs',
            bodypart: 'waist',
            reps: 13,
            sets: 5,
          },
        ],
      },
      {
        day: 5,
        exercices: null,
      },
      {
        day: 6,
        exercices: [
          {
            equipment: 'body weight',
            muscle: 'lats',
            bodypart: 'back',
            reps: 13,
            sets: 5,
          },
          {
            equipment: 'body weight',
            muscle: 'pectorals',
            bodypart: 'chest',
            reps: 13,
            sets: 5,
          },
        ],
      },
      {
        day: 7,
        exercices: null,
      },
    ],
  },
  {
    difficulty: 'advanced',
    goal: 'weight_loss',
    plan: [
      {
        day: 1,
        exercices: [
          {
            equipment: 'body weight',
            muscle: 'cardiovascular system',
            bodypart: 'cardio',
            reps: 13,
            sets: 5,
          },
          {
            equipment: 'stepmill machine',
            muscle: 'cardiovascular system',
            bodypart: 'cardio',
            reps: 13,
            sets: 5,
          },
        ],
      },
      {
        day: 2,
        exercices: null,
      },
      {
        day: 3,
        exercices: [
          {
            equipment: 'stationary bike',
            muscle: 'cardiovascular system',
            bodypart: 'cardio',
            reps: 13,
            sets: 5,
          },
          {
            equipment: 'elliptical machine',
            muscle: 'cardiovascular system',
            bodypart: 'cardio',
            reps: 13,
            sets: 5,
          },
        ],
      },
      {
        day: 4,
        exercices: null,
      },
      {
        day: 5,
        exercices: [
          {
            equipment: 'body weight',
            muscle: 'cardiovascular system',
            bodypart: 'cardio',
            reps: 13,
            sets: 5,
          },
          {
            equipment: 'leverage machine',
            muscle: 'cardiovascular system',
            bodypart: 'cardio',
            reps: 13,
            sets: 5,
          },
        ],
      },
      {
        day: 6,
        exercices: null,
      },
      {
        day: 7,
        exercices: [
          {
            equipment: 'body weight',
            muscle: 'cardiovascular system',
            bodypart: 'cardio',
            reps: 13,
            sets: 5,
          },
          {
            equipment: 'leverage machine',
            muscle: 'cardiovascular system',
            bodypart: 'cardio',
            reps: 13,
            sets: 5,
          },
        ],
      },
    ],
  },
  {
    difficulty: 'advanced',
    goal: 'muscle_gain',
    plan: [
      {
        day: 1,
        exercices: [
          {
            equipment: 'stepmill machine',
            muscle: 'cardiovascular system',
            bodypart: 'cardio',
            reps: 13,
            sets: 5,
          },
          {
            equipment: 'tire',
            muscle: 'glutes',
            bodypart: 'upper legs',
            reps: 13,
            sets: 5,
          },
        ],
      },
      {
        day: 2,
        exercices: null,
      },
      {
        day: 3,
        exercices: [
          {
            equipment: 'body weight',
            muscle: 'cardiovascular system',
            bodypart: 'cardio',
            reps: 13,
            sets: 5,
          },
          {
            equipment: 'elliptical machine',
            muscle: 'cardiovascular system',
            bodypart: 'cardio',
            reps: 13,
            sets: 5,
          },
        ],
      },
      {
        day: 4,
        exercices: null,
      },
      {
        day: 5,
        exercices: [
          {
            equipment: 'body weight',
            muscle: 'cardiovascular system',
            bodypart: 'cardio',
            reps: 13,
            sets: 5,
          },
          {
            equipment: 'leverage machine',
            muscle: 'cardiovascular system',
            bodypart: 'cardio',
            reps: 13,
            sets: 5,
          },
        ],
      },
      {
        day: 6,
        exercices: null,
      },
      {
        day: 7,
        exercices: [
          {
            equipment: 'body weight',
            muscle: 'cardiovascular system',
            bodypart: 'cardio',
            reps: 13,
            sets: 5,
          },
          {
            equipment: 'leverage machine',
            muscle: 'cardiovascular system',
            bodypart: 'cardio',
            reps: 13,
            sets: 5,
          },
        ],
      },
    ],
  },
  {
    difficulty: 'advanced',
    goal: 'endurance',
    plan: [
      {
        day: 1,
        exercices: [
          {
            equipment: 'body weight',
            muscle: 'abs',
            bodypart: 'waist',
            reps: 13,
            sets: 5,
          },
          {
            equipment: 'body weight',
            muscle: 'pectorals',
            bodypart: 'chest',
            reps: 13,
            sets: 5,
          },
        ],
      },
      {
        day: 2,
        exercices: null,
      },
      {
        day: 3,
        exercices: [
          {
            equipment: 'body weight',
            muscle: 'abs',
            bodypart: 'waist',
            reps: 13,
            sets: 5,
          },
          {
            equipment: 'body weight',
            muscle: 'pectorals',
            bodypart: 'chest',
            reps: 13,
            sets: 5,
          },
        ],
      },
      {
        day: 4,
        exercices: null,
      },
      {
        day: 5,
        exercices: [
          {
            equipment: 'dumbbell',
            muscle: 'pectorals',
            bodypart: 'chest',
            reps: 13,
            sets: 5,
          },
          {
            equipment: 'barbell',
            muscle: 'pectorals',
            bodypart: 'chest',
            reps: 13,
            sets: 5,
          },
        ],
      },
      {
        day: 6,
        exercices: null,
      },
      {
        day: 7,
        exercices: [
          {
            equipment: 'stability ball',
            muscle: 'pectorals',
            bodypart: 'chest',
            reps: 13,
            sets: 5,
          },
          {
            equipment: 'barbell',
            muscle: 'pectorals',
            bodypart: 'chest',
            reps: 13,
            sets: 5,
          },
        ],
      },
    ],
  },
];
