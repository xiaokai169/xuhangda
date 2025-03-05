// src/project-log/dto/log-flat.dto.ts
import { Expose, Transform } from 'class-transformer';

export class LogFlatDto {
  @Expose()
  id: number;

  @Expose()
  projectId: string;

  @Expose()
  date: string;

  @Expose()
  content: string;

  @Expose()
  recorder: string;

  @Expose()
  attachments: string[];

  @Expose()
  weather?: string;

  @Expose()
  createdAt: Date;

  @Expose()
  updatedAt: Date;

  // 将 project.project_name 映射到 projectName
  @Expose({ name: 'projectName' })
  @Transform(({ obj }) => obj.project?.project_name || null)
  projectName: string;

  // 将 project.organization.name 映射到 organizationName
  @Expose({ name: 'organizationName' })
  @Transform(({ obj }) => obj.project?.organization?.name || null)
  organizationName: string;
}