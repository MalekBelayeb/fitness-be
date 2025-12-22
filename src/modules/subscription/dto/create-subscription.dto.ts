import { ApiProperty } from '@nestjs/swagger';
import z from 'zod';

export const createSubscriptionRequestDtoSchema = z.object({
  coachId: z.string(),
  firstname: z.string(),
  lastname: z.string(),
  password: z.string(),
  email: z.string(),
  startDate: z.coerce.date(),
  endDate: z.coerce.date(),
  phoneNumber: z.string(),
});

export type CreateSubscriptionRequestDtoType = z.infer<
  typeof createSubscriptionRequestDtoSchema
>;

// swagger doc
export class CreateSubscriptionApiBody {
  @ApiProperty({ example: '55317899' })
  phoneNumber: number;
  @ApiProperty({ example: 'test123' })
  firstname: string;
  @ApiProperty({ example: 'test123' })
  lastname: string;
  @ApiProperty({ example: 'test123' })
  password: string;
  @ApiProperty({ example: 'test123@example.com' })
  email: string;
}
