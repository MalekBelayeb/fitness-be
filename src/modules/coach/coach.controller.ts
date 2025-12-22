import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UsePipes,
} from '@nestjs/common';
import { CoachService } from './coach.service';
import {
  type CreateCoachRequestDtoType,
  createCoachRequestDtoSchema,
  CreateCoachApiBody,
} from './dto/create-coach.dto';
import { UpdateCoachDto } from './dto/update-coach.dto';
import { ZodValidationPipe } from 'nestjs-zod';
import { ApiBody } from '@nestjs/swagger';

@Controller('api/coach')
export class CoachController {
  constructor(private readonly coachService: CoachService) {}

  @Post()
  @ApiBody({
    type: CreateCoachApiBody,
    description: 'Coach input body',
    required: true,
  })
  @UsePipes(new ZodValidationPipe(createCoachRequestDtoSchema))
  create(@Body() createCoachDto: CreateCoachRequestDtoType) {
    return this.coachService.create(createCoachDto);
  }

  @Get()
  findAll() {
    return this.coachService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.coachService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateCoachDto: UpdateCoachDto) {
    return this.coachService.update(+id, updateCoachDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.coachService.remove(+id);
  }
}
