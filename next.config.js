// @ts-check

/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  output: 'standalone',

  async rewrites() {
    return [
      {
        source: '/v1/messages',
        destination: '/api/anthropic/v1/messages',
      },
      {
        source: '/v1/:path*',
        destination: '/api/proxy/v1/:path*',
      },
      {
        source: '/:path((?!api|_next|admin|dashboard|auth|setup|v1).*)',
        destination: '/api/proxy/v1/:path*',
      },
    ];
  },
  
  // 启用instrumentation功能
  // Next.js 15中不再需要experimental配置，instrumentation功能已默认启用
  
  webpack: (config, { dev }) => {
  // CI 低内存构建（CI_BUILD_LITE=1，仅 Dockerfile 构建阶段设置）：关闭 webpack 缓存与压缩，
  // 压缩改由独立 esbuild 进程完成（npm run build:minify），两阶段内存峰值不叠加。
  if (process.env.CI_BUILD_LITE === '1' && !dev) {
    config.cache = false;
    config.optimization.minimize = false;
  }

    config.resolve.fallback = {
      ...config.resolve.fallback,
      net: false,
      tls: false,
      dns: false,
      fs: false,
    };
    
    // 添加对opentelemetry包的警告忽略
    config.ignoreWarnings = [
      ...(config.ignoreWarnings || []),
      { module: /opentelemetry/ }
    ];
    
    return config;
  },
  // 设置服务端默认端口
  env: {
    PORT: '3333',
  },
  typescript: {
    ignoreBuildErrors: true
  }
};

module.exports = nextConfig; 