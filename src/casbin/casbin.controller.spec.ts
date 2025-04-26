import { Test, TestingModule } from '@nestjs/testing';
import { CasbinController } from './casbin.interfaces';
import { CasbinService } from './casbin.service';

describe('CasbinController', () => {
  let controller: CasbinController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CasbinController],
      providers: [CasbinService],
    }).compile();

    controller = module.get<CasbinController>(CasbinController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
