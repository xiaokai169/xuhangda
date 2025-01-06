import { Test, TestingModule } from '@nestjs/testing';
import { OaProjectController } from './oa_project.controller';
import { OaProjectService } from './oa_project.service';

describe('OaProjectController', () => {
  let controller: OaProjectController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [OaProjectController],
      providers: [OaProjectService],
    }).compile();

    controller = module.get<OaProjectController>(OaProjectController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
