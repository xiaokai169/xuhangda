import { Test, TestingModule } from '@nestjs/testing';
import { OaProjectService } from './oa_project.service';

describe('OaProjectService', () => {
  let service: OaProjectService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [OaProjectService],
    }).compile();

    service = module.get<OaProjectService>(OaProjectService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
