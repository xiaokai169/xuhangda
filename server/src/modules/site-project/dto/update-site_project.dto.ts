import { ApiProperty, PartialType } from '@nestjs/swagger';
import { CreateSiteProjectDto } from './create-site_project.dto';

export class UpdateSiteProjectDto extends PartialType(CreateSiteProjectDto) {
  @ApiProperty({
    description: '项目id',
    required: false,
  })
  id: string;
}
