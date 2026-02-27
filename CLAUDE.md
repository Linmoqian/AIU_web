# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with this repository.

## 项目结构

这是一个使用 Next.js 16 + React 19 + TypeScript + Tailwind CSS v4 构建的单页面应用项目。

### 目录布局

```
aiu_web/                    # 主要应用目录（在此目录下执行所有命令）
├── app/                    # Next.js App Router 目录
│   ├── layout.tsx          # 根布局（定义字体、元数据）
│   ├── page.tsx            # 首页
│   ├── globals.css         # 全局样式（使用 Tailwind v4）
│   └── favicon.ico         # 网站图标
├── public/                 # 静态资源目录
├── next.config.ts          # Next.js 配置
├── tsconfig.json           # TypeScript 配置
├── postcss.config.mjs      # PostCSS 配置（Tailwind CSS）
├── eslint.config.mjs       # ESLint 配置
└── package.json            # 依赖管理
```

### 关键技术配置

- **路径别名**: `@/*` 映射到 `aiu_web/*`（在 tsconfig.json 中配置）
- **字体**: 使用 Geist Sans 和 Geist Mono（通过 `next/font/google`）
- **样式**: Tailwind CSS v4（使用 `@import "tailwindcss"` 语法）
- **暗色模式**: 通过 `prefers-color-scheme: dark` 媒体查询自动切换

## 开发命令

所有命令必须在 `aiu_web` 目录下执行：

```bash
cd aiu_web
```

### 常用命令

- `npm run dev` - 启动开发服务器（http://localhost:3000）
- `npm run build` - 构建生产版本
- `npm start` - 启动生产服务器（需先执行 build）
- `npm run lint` - 运行 ESLint 检查

## 开发注意事项

### 页面开发

- 所有页面组件放在 `app/` 目录下
- 使用 App Router（非 Pages Router）
- 页面文件必须命名为 `page.tsx`
- 布局文件使用 `layout.tsx`

### 样式指南

- 使用 Tailwind CSS v4 的 `@import "tailwindcss"` 语法
- CSS 变量定义在 `globals.css` 的 `:root` 中
- 暗色模式通过媒体查询自动应用，无需手动切换

### TypeScript

- 启用严格模式（`strict: true`）
- 使用 React 19 和 Next.js 16 最新特性
- 组件使用 React Server Components 默认

### 路径导入

使用 `@/` 别名导入文件：

```tsx
import Component from '@/components/Component';
```

## 项目当前状态

项目为初始创建状态，仅包含 Next.js 默认模板页面。当前主页面（`app/page.tsx`）为示例内容，可根据需求修改。

## 包管理器

项目使用 npm 作为包管理器。
