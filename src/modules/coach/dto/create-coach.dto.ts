export class CreateCoachDto {}

import { ApiProperty } from '@nestjs/swagger';
import z from 'zod';

export const createCoachRequestDtoSchema = z.object({
  firstname: z.string(),
  lastname: z.string(),
  password: z.string(),
  email: z.string(),
});

export type CreateCoachRequestDtoType = z.infer<
  typeof createCoachRequestDtoSchema
>;

// swagger doc
export class CreateCoachApiBody {
  @ApiProperty({ example: 'test123' })
  firstname: string;
  @ApiProperty({ example: 'test123' })
  lastname: string;
  @ApiProperty({ example: 'test123' })
  password: string;
  @ApiProperty({ example: 'test123@example.com' })
  email: string;
}
