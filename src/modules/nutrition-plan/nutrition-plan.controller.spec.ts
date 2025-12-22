import { Test, TestingModule } from '@nestjs/testing';
import { NutritionPlanController } from './nutrition-plan.controller';
import { NutritionPlanService } from './nutrition-plan.service';

describe('NutritionPlanController', () => {
  let controller: NutritionPlanController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [NutritionPlanController],
      providers: [NutritionPlanService],
    }).compile();

    controller = module.get<NutritionPlanController>(NutritionPlanController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
