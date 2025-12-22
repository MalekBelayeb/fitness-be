import { GenderType } from 'generated/prisma';
import { z } from 'zod';

export const editUserRequestDtoSchema = z.object({
  firstname: z.string(),
  lastname: z.string(),
  phoneNumber: z.string(),
  password: z.string(),
  birthDate: z.date(),
  gender: z.enum(GenderType),
});

export type EditUserRequestDtoType = z.infer<typeof editUserRequestDtoSchema>;
