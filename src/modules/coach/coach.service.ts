import { Injectable } from '@nestjs/common';
import {
  CreateCoachDto,
  CreateCoachRequestDtoType,
} from './dto/create-coach.dto';
import { UpdateCoachDto } from './dto/update-coach.dto';
import { PrismaService } from '@infrastructure/prisma.infra';
import * as bcrypt from 'bcrypt';

@Injectable()
export class CoachService {
  constructor(private prismaService: PrismaService) {}

  async create(createCoachDto: CreateCoachRequestDtoType) {
    const hashPassword = await bcrypt.hash(createCoachDto.password, 10);

    const newCoach = this.prismaService.coach.create({
      data: {
        email: createCoachDto.email,
        password: hashPassword,
        firstname: createCoachDto.firstname,
        lastname: createCoachDto.lastname,
      },
    });
    return newCoach;
  }
}
