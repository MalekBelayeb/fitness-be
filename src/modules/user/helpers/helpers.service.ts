import { ActivityLevelType, GenderType } from 'generated/prisma';

export function calculateAge(birthDate: Date) {
  const today = new Date();
  return today.getFullYear() - birthDate.getFullYear();
}
export function calculateBmi(weight: number, height: number) {
  return weight / ((height / 100) * (height / 100));
}
export function calculateBmr(
  gender: GenderType,
  age: number,
  weight: number,
  height: number,
) {
  const statisticalCorrectionConst = gender == 'M' ? 5 : -161;
  return weight * 10 + height * 6.25 - age * 5 + statisticalCorrectionConst;
}
export function calculateTdee(bmr: number, activityLevel: ActivityLevelType) {
  return bmr * activityFactor[activityLevel];
}

const activityFactor: Record<ActivityLevelType, number> = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  very_active: 1.725,
  extra_active: 1.9,
};
