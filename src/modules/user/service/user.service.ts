import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { PrismaService } from '@infrastructure/prisma.infra';
import { type EditHealthProfileRequestDtoType } from '@user/dto/requests/edit-health-profile.request.dto';
import {
  calculateAge,
  calculateBmi,
  calculateBmr,
  calculateTdee,
} from '@user/helpers/helpers.service';
import { EditUserRequestDtoType } from '@user/dto/requests/edit-user.request.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UserService {
  constructor(private prisma: PrismaService) {}

  async getHealthProfile(userId: string) {
    const healthProfile = await this.prisma.healthProfile.findFirst({
      where: { userId },
    });
    if (!healthProfile)
      throw new HttpException(
        'health profile not found',
        HttpStatus.BAD_REQUEST,
      );
    return healthProfile;
  }

  async editUser(id: string, editUserDto: EditUserRequestDtoType) {
    const hashPassword = await bcrypt.hash(editUserDto.password, 10);

    const updatedUser = await this.prisma.user.update({
      where: { id },
      data: {
        firstname: editUserDto.firstname,
        lastname: editUserDto.lastname,
        birthDate: editUserDto.birthDate,
        gender: editUserDto.gender,
        phoneNumber: editUserDto.phoneNumber,
        password: hashPassword,
        isFirstLogin: false,
      },
      omit: {
        password: true,
      },
    });
    return updatedUser;
  }

  async getUser(id: string) {
    const user = await this.prisma.user.findFirst({
      where: { id },
      omit: {
        password: true,
      },
      include: {
        WorkoutPlan: {
          take: 1,
          orderBy: {
            createdAt: 'desc',
          },

          include: {
            WorkoutPlanDay: {
              where: {
                Excercice: {
                  some: {},
                },
              },
              select: {
                plannedDate: true,
              },
            },
          },
        },
      },
    });
    if (!user)
      throw new HttpException('User not found', HttpStatus.BAD_REQUEST);

    return user;
  }

  async editHealthProfile(
    id: string,
    editHealthProfileRequestDto: EditHealthProfileRequestDtoType,
  ) {
    const user = await this.getUser(id);
    const bmi = calculateBmi(
      editHealthProfileRequestDto.weightInKg,
      editHealthProfileRequestDto.heightInCm,
    );
    const age = calculateAge(user.birthDate);
    const bmr = calculateBmr(
      user.gender,
      age,
      editHealthProfileRequestDto.weightInKg,
      editHealthProfileRequestDto.heightInCm,
    );
    const tdee = calculateTdee(bmr, editHealthProfileRequestDto.activityLevel);
    const healthProfileToUpsertBody = {
      weightInKg: editHealthProfileRequestDto.weightInKg,
      heightInCm: editHealthProfileRequestDto.heightInCm,
      bmi,
      bmr,
      tdee,
      activityLevel: editHealthProfileRequestDto.activityLevel,
      dietPreference: editHealthProfileRequestDto.dietPreference,
      fitnessExperience: editHealthProfileRequestDto.fitnessExperience,
      healthCondition: editHealthProfileRequestDto.healthCondition,
      goal: editHealthProfileRequestDto.goal,
    };
    const healthProfile = await this.prisma.healthProfile.upsert({
      where: { userId: id },
      update: healthProfileToUpsertBody,
      create: {
        ...healthProfileToUpsertBody,
        userId: id,
      },
    });

    return healthProfile;
  }
}
