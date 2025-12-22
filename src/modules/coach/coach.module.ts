import { Module } from '@nestjs/common';
import { CoachService } from './coach.service';
import { CoachController } from './coach.controller';
import { PrismaService } from '@infrastructure/prisma.infra';

@Module({
  controllers: [CoachController],
  providers: [CoachService, PrismaService],
})
export class CoachModule {}
