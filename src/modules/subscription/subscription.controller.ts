import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UsePipes,
  Query,
  DefaultValuePipe,
  ParseIntPipe,
  UseGuards,
} from '@nestjs/common';
import { SubscriptionService } from './subscription.service';
import {
  type CreateSubscriptionRequestDtoType,
  createSubscriptionRequestDtoSchema,
} from './dto/create-subscription.dto';
import { UpdateSubscriptionDto } from './dto/update-subscription.dto';
import { ZodValidationPipe } from '@core/pipes/zod.validation.pipe';
import { JwtAuthGuard } from '@core/guards/jwt-auth-guard';

@Controller('api/subscription')
export class SubscriptionController {
  constructor(private readonly subscriptionService: SubscriptionService) {}

  @Post()
  @UsePipes(new ZodValidationPipe(createSubscriptionRequestDtoSchema))
  @UseGuards(JwtAuthGuard)
  create(@Body() createSubscriptionDto: CreateSubscriptionRequestDtoType) {
    return this.subscriptionService.create(createSubscriptionDto);
  }

  @Get()
  @UseGuards(JwtAuthGuard)
  findAll(
    @Query('limit', new DefaultValuePipe(50), ParseIntPipe)
    limit?: number,
    @Query('page') page?: number,
    @Query('searchTerm') searchTerm?: string,
  ) {
    return this.subscriptionService.findAll(page, limit, searchTerm);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  remove(@Param('id') id: string) {
    return this.subscriptionService.remove(id);
  }
}
