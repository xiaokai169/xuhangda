module.exports = {
  apps: [{
    name: 'nest-app',
    script: './dist/main.js',
    cwd: '/home/project',      // 项目根目录绝对路径
    instances: 2,
    exec_mode: 'cluster',
    env: {
      PORT: 3000,
      NODE_ENV: 'production'
    },
    error_file: './logs/error.log',
    out_file: './logs/out.log',
  }]
};