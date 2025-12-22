import { Injectable } from '@nestjs/common';
import { type CreateSubscriptionRequestDtoType } from './dto/create-subscription.dto';
import { UpdateSubscriptionDto } from './dto/update-subscription.dto';
import { PrismaService } from '@infrastructure/prisma.infra';
import { Prisma } from 'generated/prisma';

@Injectable()
export class SubscriptionService {
  constructor(private prismaService: PrismaService) {}
  async create(createSubscriptionDto: CreateSubscriptionRequestDtoType) {
    const newUser = await this.prismaService.user.create({
      data: {
        email: createSubscriptionDto.email,
        password: createSubscriptionDto.password,
        firstname: createSubscriptionDto.firstname,
        lastname: createSubscriptionDto.lastname,
        fullname: `${createSubscriptionDto.firstname} ${createSubscriptionDto.lastname}`,
        phoneNumber: createSubscriptionDto.phoneNumber,
        birthDate: new Date(),
        gender: 'M',
      },
    });
    const newSubscription = await this.prismaService.subscription.create({
      data: {
        coachId: createSubscriptionDto.coachId,
        userId: newUser.id,
        expireDate: createSubscriptionDto.endDate,
      },
    });
    return newSubscription;
  }

  async findAll(page?: number, limit?: number, searchTerm?: string) {
    const whereCriteria = {
      isArchived: false,
      ...(searchTerm && {
        OR: [
          { user: { fullname: { contains: searchTerm } } },
          { user: { email: { contains: searchTerm } } },
        ],
      }),
    } as Prisma.SubscriptionWhereInput;

    const [subscriptions, total] = await this.prismaService.$transaction([
      this.prismaService.subscription.findMany({
        where: whereCriteria,
        select: {
          id: true,
          expireDate: true,
          createdAt: true,
          user: {
            select: {
              email: true,
              firstname: true,
              lastname: true,
              phoneNumber: true,
              isFirstLogin: true,
            },
          },
        },
        ...(limit && { take: limit }),
        ...(page && { skip: (page - 1) * (limit ?? 0) }),
        orderBy: {
          createdAt: 'desc',
        },
      }),
      this.prismaService.subscription.count({
        where: whereCriteria,
      }),
    ]);
    return { meta: { page, limit, total }, subscriptions };
  }

  async remove(id: string) {
    await this.prismaService.subscription.update({
      where: {
        id,
      },
      data: {
        isArchived: true,
      },
    });
  }
}
