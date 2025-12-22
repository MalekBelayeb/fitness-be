import {
  Controller,
  Get,
  Post,
  Param,
  Delete,
  ParseUUIDPipe,
  UsePipes,
  Body,
} from '@nestjs/common';
import { WorkoutPlanService } from './service/workout-plan.service';
import { ApiResponseDto } from '@core/models/api.response.dto';
import { ZodValidationPipe } from 'nestjs-zod';
import {
  type CreateWorkoutPlanDtoType,
  createWorkoutPlanDtoSchema,
} from './dto/create-workout-plan.dto';

@Controller('api/workout-plan')
export class WorkoutPlanController {
  constructor(private readonly workoutPlanService: WorkoutPlanService) {}

  @Post('generate/:id')
  async generateWorkoutPlan(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<ApiResponseDto<null>> {
    await this.workoutPlanService.generate(id);
    return {
      statusCode: 200,
      message: 'workout plan generated successfully',
      data: null,
    };
  }

  @Post('create/:id')
  @UsePipes(new ZodValidationPipe(createWorkoutPlanDtoSchema))
  async createWorkoutPlan(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() createWorkoutPlanDto: CreateWorkoutPlanDtoType,
  ): Promise<ApiResponseDto<null>> {
    await this.workoutPlanService.createWorkoutPlan(id, createWorkoutPlanDto);
    return {
      statusCode: 200,
      message: 'workout plan created successfully',
      data: null,
    };
  }

  @Get('/:id')
  async getWorkoutPlans(@Param('id', ParseUUIDPipe) id: string) {
    return await this.workoutPlanService.getWorkoutPlans(id);
  }

  @Get('exercices/:userId/:plannedDate')
  findPlannedExercicesByDate(
    @Param('userId', ParseUUIDPipe) userId: string,
    @Param('plannedDate') plannedDate: Date,
  ) {
    return this.workoutPlanService.findPlannedExercicesByDate(
      userId,
      plannedDate,
    );
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.workoutPlanService.remove(id);
  }
}
