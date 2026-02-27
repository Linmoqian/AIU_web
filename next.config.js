/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  // 图片优化配置
  images: {
    unoptimized: true, // 开发环境禁用优化，避免导入问题
  },
}

module.exports = nextConfig
