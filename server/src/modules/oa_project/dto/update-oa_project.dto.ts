import { PartialType } from '@nestjs/swagger';
import { CreateOaProjectDto } from './create-oa_project.dto';

export class UpdateOaProjectDto extends PartialType(CreateOaProjectDto) {}
