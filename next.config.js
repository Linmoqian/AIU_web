/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,

  // 图片优化配置
  images: {
    unoptimized: true, // 开发环境禁用优化，避免导入问题
  },

  // 实验性功能
  experimental: {
    serverActions: true,
  },
}

module.exports = nextConfig
