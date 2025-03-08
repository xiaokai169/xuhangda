import { createParamDecorator, ExecutionContext, Injectable, NotFoundException } from '@nestjs/common';
import { CreateProjectLogDto } from './dto/create-project-log.dto';
import { UpdateProjectLogDto } from './dto/update-project-log.dto';
import { PrismaService } from '@/modules/prisma/prisma.service';
import { PrismaClientKnownRequestError, PrismaClientValidationError } from '@prisma/client/runtime/library';
import { responseMessage } from '@/utils';
import { CreateAttendanceDto } from '@/modules/attendance/dto/create-attendance.dto';
import { ProjectLog } from '@/modules/project-log/entities/project-log.entity';
import dayjs from 'dayjs';
// 定义装饰器
@Injectable()
export class ProjectLogService {
  constructor(private readonly prisma: PrismaService) {

  }

  async create(createProjectLogDto: CreateProjectLogDto) {
    try {
      // 1. 转换 DTO 到 Prisma 输入类型
      const data = {
        projectId: createProjectLogDto.projectId,
        date: createProjectLogDto.date, // 如果未传则使用当前时间
        content: createProjectLogDto.content,
        recorder: createProjectLogDto.recorder,
        attachments: createProjectLogDto.attachments ?? [], // 默认空数组
        weather: createProjectLogDto.weather,
      };

      // 2. 创建日志记录
      const newLog = await this.prisma.project_log.create({
        data,
      });

      // this.logger.log(`日志创建成功 - ID: ${newLog.id}`);
      return responseMessage<CreateProjectLogDto>(newLog);

    } catch (error) {
      // this.logger.error(`日志创建失败: ${error.message}`, error.stack);

      // 3. 处理已知 Prisma 错误
      if (error instanceof PrismaClientKnownRequestError) {
        switch (error.code) {
          case 'P2003': // 外键约束失败 (关联的 projectId 不存在)
            throw new Error(`关联项目不存在 - ${createProjectLogDto.projectId}`);
          case 'P2002': // 唯一约束冲突（如果模型中有唯一约束）
            throw new Error('日志记录重复');
        }
      }

      // 4. 处理字段验证错误
      if (error instanceof PrismaClientValidationError) {
        throw new Error('请求数据格式错误');
      }

      // 5. 其他未知错误
      throw new Error('系统内部错误');
    }
  }
  async findAll(params:any) {
    console.log(params);
    try {
      const results = await this.prisma.project_log.findMany({
        where: {
          projectId: params.projectId,
        },
        include: {
          project: {
            select:  {
            project_name:true,
            organization:{
              select:{
                name:true
              }
            },
            },
          },
        },
        orderBy: { createdAt: 'desc' }, // 按创建时间倒序

      });
      return responseMessage<CreateProjectLogDto[]>(results);
    } catch (error) {
      // this.logger.error(`查询日志失败: ${error.message}`, error.stack);
      throw new Error('查询失败，请稍后重试');
    }
  }

  async findOne(id: number) {
    try {
      const log = await this.prisma.project_log.findUnique({
        where: { id },
      });

      if (!log) {
        return responseMessage(log, '`日志 ID ${id} 不存在`', -1);
      }

      return responseMessage(log, '查询成功', 200);
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      return responseMessage(error, `查询日志 ID ${id} 失败: ${error.message}`, -1);
      throw new Error('查询失败');
    }
  }

  async update(id: number, updateProjectLogDto: UpdateProjectLogDto) {
    try {
      const { projectId, date, content, recorder, attachments, weather } = updateProjectLogDto;
      console.log(attachments);
      console.log(updateProjectLogDto);
      const result = await this.prisma.project_log.update({
        where: { id },
        data: {
          projectId, date, content, recorder, attachments, weather,
        },
      });
      return responseMessage<UpdateProjectLogDto>(result);
    } catch (error) {
      return responseMessage(error, '更改失败', -1);
    }
  }

  remove(id: number) {
    return `This action removes a #${id} projectLog`;
  }
}
