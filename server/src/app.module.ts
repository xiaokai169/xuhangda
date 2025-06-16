/*
 * @Author: 白雾茫茫丶<baiwumm.com>
 * @Date: 2024-07-12 14:34:56
 * @LastEditors: 白雾茫茫丶<baiwumm.com>
 * @LastEditTime: 2024-09-09 09:57:27
 * @Description: AppModule
 */
import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { WinstonModule } from 'nest-winston';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path'; // 用于拼接绝对路径

import { LoggerMiddleware } from '@/middleware/logger.middleware'; // 全局日志中间件
import { MessageModule } from '@/modules/administrative/message/message.module'; // 智能行政 - 消息公告
import { OrganazationModule } from '@/modules/administrative/organazation/organazation.module'; // 智能行政-组织管理
import { PostManageModule } from '@/modules/administrative/post-manage/post-manage.module'; // 智能行政-岗位管理

import { AuthModule } from '@/modules/auth/auth.module'; // 登录授权
import { FileUploadModule } from '@/modules/file-upload/file-upload.module'; // 文件上传
import { InternalizationModule } from '@/modules/system-manage/internalization/internalization.module'; // 系统管理 - 国际化
import { MenuManageModule } from '@/modules/system-manage/menu-manage/menu-manage.module'; // 系统管理 - 菜单管理
import { OperationLogModule } from '@/modules/system-manage/operation-log/operation-log.module'; // 系统管理 - 操作日志
import { RoleManageModule } from '@/modules/system-manage/role-manage/role-manage.module'; // 系统管理 - 角色管理
import { UserManageModule } from '@/modules/system-manage/user-manage/user-manage.module'; // 系统管理 - 用户管理
// 字典管理
import { DictionaryModule } from '@/modules/system-manage/dictionary/dictionary.module'
import { DictionaryTypeModule } from './modules/system-manage/dictionary-type/dictionary-type.module';
import { SiteProjectModule } from './modules/site-project/site_project.module';
import { EmployeeModule } from './modules/employee/employee.module';
import { AttendanceModule } from './modules/attendance/attendance.module';
import { ProjectLogModule } from './modules/project-log/project-log.module';
import { PurchaseModule } from './modules/purchase/purchase.module';
import winstonLogger from './config/winston.config';
import {ScheduleModule} from '@nestjs/schedule'
import { FinanceMangeModule } from './modules/finance-mange/finance-mange.module';
import { SalarySheetModule } from './modules/salary-sheet/salary-sheet.module';
import { FileSystemModule } from './modules/file-system/file-system.module';
import { ProjectStatistsModule } from './modules/project-statists/project-statists.module';
import { FileToolModule } from './modules/file-tool/file-tool.module';
@Module({
  imports: [
    OrganazationModule,
    PostManageModule,
    AuthModule,
    UserManageModule,
    FileUploadModule,
    OperationLogModule,
    InternalizationModule,
    MenuManageModule,
    RoleManageModule,
    MessageModule,
    WinstonModule.forRoot({
      transports: winstonLogger.transports,
      format: winstonLogger.format,
      defaultMeta: winstonLogger.defaultMeta,
      exitOnError: false, // 防止意外退出
    }),
    // 发布-订阅模块
    EventEmitterModule.forRoot(),
    DictionaryModule,
    DictionaryTypeModule,
    SiteProjectModule,
    EmployeeModule,
    AttendanceModule,
    ProjectLogModule,
    PurchaseModule,
    ScheduleModule.forRoot(),
    FinanceMangeModule,
    SalarySheetModule,
    FileSystemModule,
    ProjectStatistsModule,
    FileToolModule,
    ServeStaticModule.forRoot({
      rootPath: join(__dirname, '..', 'upload'), // 静态文件根目录（绝对路径）
      // 可选配置（根据需求添加）
      serveRoot: '/', // 静态文件的访问根路径（默认 '/'，即直接通过 / 访问）
      exclude: ['/api*'], // 排除 API 路由（避免静态文件覆盖 API）
      serveStaticOptions: {
        index: 'index.html', // 默认索引文件（可选，默认 'index.html'）
        maxAge: '30d', // 浏览器缓存时间（可选）
        // 其他 serve-static 支持的选项（如 etag、fallthrough 等）
      },
    }),
  ],
  controllers: [],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(LoggerMiddleware).forRoutes('*');
  }
}
