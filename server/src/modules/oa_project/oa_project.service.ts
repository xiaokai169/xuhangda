import { Injectable } from '@nestjs/common';
import { CreateOaProjectDto } from './dto/create-oa_project.dto';
import { UpdateOaProjectDto } from './dto/update-oa_project.dto';

@Injectable()
export class OaProjectService {
  create(createOaProjectDto: CreateOaProjectDto) {
    return 'This action adds a new oaProject';
  }

  findAll() {
    return `This action returns all oaProject`;
  }

  findOne(id: number) {
    return `This action returns a #${id} oaProject`;
  }

  update(id: number, updateOaProjectDto: UpdateOaProjectDto) {
    return `This action updates a #${id} oaProject`;
  }

  remove(id: number) {
    return `This action removes a #${id} oaProject`;
  }
}
