import { ApiProperty, PartialType } from '@nestjs/swagger';
import { CreateProjectLogDto } from './create-project-log.dto';
import { ArrayNotEmpty, IsArray, IsDateString, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class UpdateProjectLogDto  {
  @ApiProperty({
    description: '关联项目ID',
    example: 'clpxk9dql0000xq4q4q4q4q4q'
  })
  projectId?: string;

  @ApiProperty({
    description: '日志记录日期 (ISO格式，可选)',
    example: '2024-05-20',
    required: false
  })
  date?: string; // 不传则默认 now()

  @ApiProperty({
    description: '日志内容',
    example: '今日完成混凝土浇筑'
  })
  content?: string;

  @ApiProperty({
    description: '记录人姓名',
    example: '张三'
  })
  recorder?: string;

  @ApiProperty({
    description: '附件URL列表',
    example: ['https://example.com/file1.pdf', 'https://example.com/file2.jpg'],
    type: [String],
    required: false
  })
  @IsArray()
  @ArrayNotEmpty()
  @IsString({ each: true })
  @IsOptional()
  attachments?: string[];

  @ApiProperty({
    description: '天气情况',
    example: '晴',
    required: false
  })
  @IsString()
  @IsOptional()
  weather?: string;
}
