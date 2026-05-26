module.exports = {
  apps: [
    {
      name: 'island-wellness-tci',
      script: 'node_modules/.bin/next',
      args: 'start -p 3000',
      cwd: '/var/www/island-wellness-tci',
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: '1G',
      env: {
        NODE_ENV: 'production',
        PORT: 3000,
      },
      error_file: '/var/log/pm2/island-wellness-tci-error.log',
      out_file: '/var/log/pm2/island-wellness-tci-out.log',
      log_file: '/var/log/pm2/island-wellness-tci-combined.log',
      time: true,
    },
  ],
};
