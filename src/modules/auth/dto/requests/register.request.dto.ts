import { ApiProperty } from '@nestjs/swagger';
import { GenderType } from 'generated/prisma';
import { z } from 'zod';

export const zodOnlyDateType = () =>
  z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Must be in YYYY-MM-DD format')
    .refine((val) => !isNaN(Date.parse(val)), 'Must be a valid date');

export const registerRequestDtoSchema = z.object({
  email: z.email(),
  password: z.string(),
  firstname: z.string(),
  lastname: z.string(),
  birthDate: zodOnlyDateType(),
  gender: z.enum(GenderType),
  phoneNumber: z.string(),
});

export type RegisterRequestDtoType = z.infer<typeof registerRequestDtoSchema>;

// swagger doc
export class RegisterRequestApiBody {
  @ApiProperty({ example: 'test123@gmail.com' })
  email: string;
  @ApiProperty({ example: 'test123' })
  password: string;
  @ApiProperty({ example: 'test123' })
  firstname: string;
  @ApiProperty({ example: '55317899' })
  phoneNumber: string;
  @ApiProperty({ example: 'test123' })
  lastname: string;
  @ApiProperty({ example: '1995-12-21' })
  birthDate: Date;
  @ApiProperty({ example: 'M' })
  gender: GenderType;
}
