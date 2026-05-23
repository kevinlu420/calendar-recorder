// PM2 生产部署配置文件
// 用法: pm2 start ecosystem.config.js --env production

module.exports = {
  apps: [
    {
      name: 'calendar-recorder',
      script: './server.js',
      instances: 'max',
      exec_mode: 'cluster',
      env: {
        NODE_ENV: 'development'
      },
      env_production: {
        NODE_ENV: 'production'
      },
      // 错误输出文件
      error_file: './logs/err.log',
      // 输出文件
      out_file: './logs/out.log',
      // 日志合并
      merge_logs: true,
      // 自动重启
      autorestart: true,
      // 最大内存重启（防止内存泄漏）
      max_memory_restart: '1G',
      // 环境变量文件
      env_file: '.env',
      // 监控目录（生产环境一般不用）
      ignore_watch: ['node_modules', 'logs'],
      // 延迟重启
      max_restarts: 10,
      min_uptime: '10s'
    }
  ]
};

