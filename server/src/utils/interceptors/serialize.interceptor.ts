// src/common/interceptors/serialize.interceptor.ts
import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor
} from '@nestjs/common';
import { ClassConstructor, plainToInstance } from 'class-transformer';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable()
export class SerializeInterceptor implements NestInterceptor {
  constructor(private dto: ClassConstructor<any>) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    return next.handle().pipe(
      map(data => {
        // 1. 将原始数据转换为 DTO 实例（过滤无关字段）
        data.data = plainToInstance(this.dto, data.data, { excludeExtraneousValues: true });
        // 2. 扁平化处理：将 `project` 对象的字段提升到外层，并添加 `project` 前缀
        data.data.forEach(item => {
          if (item.project) {
            // 遍历 project 对象的每个属性
            Object.entries(item.project).forEach(([key, value]) => {
              // 生成新字段名（例如：project.name → projectName）
              const flatKey = `project${key.charAt(0).toUpperCase()}${key.slice(1)}`;
              item[flatKey] = value;
            });
            // 删除原始 project 对象
            delete item.project;
          }
        });

        console.log('处理后的数据:', data);
        return data;
      })
    );
  }
}