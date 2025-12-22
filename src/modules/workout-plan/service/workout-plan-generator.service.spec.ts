import { Test, TestingModule } from '@nestjs/testing';
import { WorkoutPlanGeneratorService } from './workout-plan-generator.service';

describe('WorkoutPlanGeneratorService', () => {
  let service: WorkoutPlanGeneratorService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [WorkoutPlanGeneratorService],
    }).compile();

    service = module.get<WorkoutPlanGeneratorService>(
      WorkoutPlanGeneratorService,
    );
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
