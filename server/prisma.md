npx Prisma 是一个用于数据库访问和管理的工具。以下是一些常用的 npx Prisma 命令和用途：

1、npx prisma init
在项目中初始化 Prisma 配置文件和数据模型文件。

2、npx prisma generate
根据数据模型生成 Prisma Client，用于与数据库交互。

3、npx prisma studio
启动可视化工具，帮助你查看和管理数据库中的数据。

4、npx prisma migrate dev
创建数据库迁移并将其应用于开发数据库。

5、npx prisma migrate deploy
将数据库迁移应用于生产数据库。

6、npx prisma introspect
从现有数据库自动生成 Prisma 数据模型。

7、npx prisma db push
将数据模型部署到数据库。


Examples

      Set up a new Prisma project
      $ prisma init

      Generate artifacts (e.g. Prisma Client)
      $ prisma generate

      Browse your data
      $ prisma studio

      Create migrations from your Prisma schema, apply them to the database, generate artifacts (e.g. Prisma Client)
      $ prisma migrate dev

      Pull the schema from an existing database, updating the Prisma schema
      $ prisma db pull

      Push the Prisma schema state to the database
      $ prisma db push

      Validate your Prisma schema
      $ prisma validate

      Format your Prisma schema
      $ prisma format

      Display Prisma version info
      $ prisma version

      Display Prisma debug info
      $ prisma debug
