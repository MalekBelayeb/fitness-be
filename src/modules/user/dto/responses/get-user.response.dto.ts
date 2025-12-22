import { GenderType } from 'generated/prisma';
import { z } from 'zod';

export const getUserResponseDtoSchema = z.object({
  id: z.string(),
  email: z.string(),
  firstname: z.string(),
  lastname: z.string(),
  phoneNumber: z.string(),
  birthDate: z.date(),
  gender: z.enum(GenderType),
  isFirstLogin: z.boolean(),
});

export type GetUserResponseDtoType = z.infer<typeof getUserResponseDtoSchema>;
