# 第一阶段：使用 Node.js 镜像构建项目
FROM node:18 as builder

# 设置工作目录
WORKDIR /app

# 复制 package.json 和 package-lock.json
COPY package*.json pnpm-lock.yaml pnpm-workspace.yaml ./

# 使用国内镜像源安装项目依赖
RUN npm install pnpm -g
RUN pnpm install
# 复制项目源代码
COPY . .

# 构建项目
RUN pnpm run build

# 第二阶段：使用 Nginx 镜像运行项目
FROM nginx:stable-alpine

# 移除 Nginx 默认配置
RUN rm /etc/nginx/conf.d/default.conf

# 复制自定义的 Nginx 配置文件
COPY nginx.conf /etc/nginx/conf.d/

# 从第一阶段复制构建好的项目文件到 Nginx 的静态文件目录
COPY --from=builder /app/dist /usr/share/nginx/html

# 暴露 Nginx 默认端口
EXPOSE 80

# 启动 Nginx
CMD ["nginx", "-g", "daemon off;"]
