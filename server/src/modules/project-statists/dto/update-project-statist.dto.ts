import { PartialType } from '@nestjs/swagger';
import { CreateProjectStatistDto } from './create-project-statist.dto';

export class UpdateProjectStatistDto extends PartialType(CreateProjectStatistDto) {}
