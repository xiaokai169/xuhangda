# 使用 Node.js 作为基础镜像
FROM node:18

# 设置工作目录
WORKDIR /app

# 复制 package.json 和 package-lock.json
COPY package*.json ./

# 安装 pnpm 时使用 npm 淘宝镜像源
RUN npm install pnpm --registry=https://registry.npmmirror.com

# 设置 pnpm 镜像源并安装依赖
RUN pnpm config set registry https://registry.npmmirror.com && \
    pnpm install
# 复制源代码
COPY . .
RUN npx prisma generate
# 暴露后端服务的端口（假设后端运行在 3000 端口）
EXPOSE 3000

# 启动后端服务
CMD ["npm", "start"]