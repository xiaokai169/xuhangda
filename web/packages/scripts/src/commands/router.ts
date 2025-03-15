import { existsSync, mkdirSync } from 'node:fs';
import { writeFile } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';

import { prompt } from 'enquirer';
import { green, red } from 'kolorist';
// existsSync, mkdirSync, writeFile：这些是 Node.js 的文件系统模块，用于检查目录是否存在、创建目录以及写入文件。
// path：Node.js 的路径模块，用于处理文件路径。
// process：Node.js 的进程模块，用于获取当前工作目录等信息。
// prompt：来自 enquirer 库，用于在命令行中与用户交互，获取输入。
// green, red：来自 kolorist 库，用于在控制台中输出带颜色的文本。

// 定义了一个接口 PromptObject，用于描述用户输入的结构。包含三个字段：
// routeName：路由名称。
// addRouteParams：是否添加路由参数。
// routeParams：路由参数。
interface PromptObject {
  routeName: string;
  addRouteParams: boolean;
  routeParams: string;
}

/** generate route */
export async function generateRoute() {
  const result = await prompt<PromptObject>([
    {
      name: 'routeName',
      type: 'text',
      message: 'please enter route name',
      initial: 'demo-route_child',
    },
    {
      name: 'addRouteParams',
      type: 'confirm',
      message: 'add route params?',
      initial: false,
    },
  ]);

  if (result.addRouteParams) {
    const answers = await prompt<PromptObject>({
      name: 'routeParams',
      type: 'text',
      message: 'please enter route params',
      initial: 'id',
    });

    Object.assign(result, answers);
  }

  const PAGE_DIR_NAME_PATTERN = /^[\w-]+[0-9a-zA-Z]+$/;

  if (!PAGE_DIR_NAME_PATTERN.test(result.routeName)) {
    throw new Error(`${red('route name is invalid, it only allow letters, numbers, "-" or "_"')}.
For example:
(1) one level route: ${green('demo-route')}
(2) two level route: ${green('demo-route_child')}
(3) multi level route: ${green('demo-route_child_child')}
(4) group route: ${green('_ignore_demo-route')}'
`);
  }

  const PARAM_REG = /^\w+$/g;

  if (result.routeParams && !PARAM_REG.test(result.routeParams)) {
    throw new Error(red('route params is invalid, it only allow letters, numbers or "_".'));
  }

  const cwd = process.cwd();

  const [dir, ...rest] = result.routeName.split('_') as string[];

  let routeDir = path.join(cwd, 'src', 'views', dir);

  if (rest.length) {
    routeDir = path.join(routeDir, rest.join('_'));
  }

  if (!existsSync(routeDir)) {
    mkdirSync(routeDir, { recursive: true });
  } else {
    throw new Error(red('route already exists'));
  }

  const fileName = result.routeParams ? `[${result.routeParams}].vue` : 'index.vue';

  const vueTemplate = `<script setup lang="ts"></script>

<template>
  <div>${result.routeName}</div>
</template>

<style scoped></style>
`;

  const filePath = path.join(routeDir, fileName);

  await writeFile(filePath, vueTemplate);
}
