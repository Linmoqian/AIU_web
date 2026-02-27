# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 项目概述

这是华南农业大学 AIU 人工智能协会的官方网站，一个基于单页应用架构的综合性 Web 平台。网站采用前端 HTML/CSS/JS + 后端 PHP + MySQL 的架构，支持协会介绍、项目展示、报名系统、录取查询和 AI 答疑等功能。

## 开发命令

### 安装依赖
```bash
npm install
```

### 本地开发
需要同时启动两个服务：

**终端 1 - 前端开发服务器（端口 5173）：**
```bash
npm start
```

**终端 2 - PHP 后端服务（端口 5174）：**
```bash
php -S 127.0.0.1:5174 -t .
```

访问：`http://localhost:5173`

### 生成文档索引
在 `docs/` 目录添加新 Markdown 文件后，运行：
```bash
npm run docs:gen
```

这会更新 `docs/docs.json` 文件，使新文档在项目展示页面可见。

### 测试数据库连接
访问 `/API/db_test.php` 可自动创建数据库表结构。
访问 `/API/ping.php` 检查 API 健康状态。

## 架构说明

### 单页应用路由
主入口 `index.html` 实现了基于 hash 的路由系统。所有内容通过 iframe 动态加载：
- `#home` → `html/about.html`（协会介绍）
- `#about` → `html/手风琴菜单.html`（部门介绍）
- `#project` → `html/md-viewer.html`（项目展示 - Markdown 文档查看器）
- `#chat` → `html/chat.html`（AI 答疑）
- `#sign` → `html/send.html`（报名表单）
- `#query` → `html/query.html`（录取查询）
- `#me` → `html/user.html`（用户中心）

特殊路由 `#open=<url>` 支持打开外部链接。

### 主题系统
网站使用 CSS 变量实现深色/浅色主题自动切换（基于 `prefers-color-scheme`）。核心变量定义在 `index.html` 的 `<style>` 中：
- `--bg`: 背景色
- `--sidebar-bg`: 侧栏背景
- `--text`: 文字颜色
- `--icon`: 图标颜色
- `--glass-bg`: 毛玻璃效果背景

### 后端 API 架构
所有 API 接口位于 `API/` 目录：

- **config.php**: 数据库配置和工具函数
  - `get_pdo()`: 获取 PDO 连接（自动创建数据库）
  - `ensure_schema()`: 自动初始化表结构（signup、admissions 表）
  - `json_response()`: JSON 响应封装
  - `cors()`: CORS 头处理

- **signup.php**: 报名接口（POST）
- **status.php**: 录取状态查询（POST，支持 mobile 或 name 参数）
- **list_signups.php**: 管理员获取报名列表（GET）
- **decide.php**: 更新录取决策（POST）
- **delete_signup.php**: 删除报名记录（POST）
- **upload.php**: 头像上传（POST）
- **ping.php**: 健康检查（GET）

### 数据库结构
两个核心表：

**signup 表** - 报名信息
- 主键：`id`
- 唯一键：`mobile`（手机号）
- 索引：`name`, `status`
- 录取状态值：`pending`（待审核）、`interview`（待面试）、`admitted`（已录取）、`rejected`（未录取）

**admissions 表** - 录取结果
- 主键：`id`
- 唯一键：`mobile`

### Markdown 文档系统
- 文档存放在 `docs/` 目录
- `docs/docs.json` 是文档索引（由 `scripts/gen-docs-json.js` 生成）
- `docs/list.php` 提供 JSON 格式的文档列表 API
- `html/md-viewer.html` 使用 markdown-it + highlight.js + DOMPurify 渲染 Markdown
- 支持通过 URL 参数 `?file=文件名` 直接打开特定文档

### 用户会话系统
使用 localStorage 存储会话信息（键名：`aiu_session`），包含 `username` 字段。相关页面（`send.html`, `chat.html`, `user.html`）共享此会话状态。

### AI 答疑功能
集成 Dify API：
- API Key 配置位置：`html/chat.html` 中的 `API_KEY` 常量
- 使用流式响应实现实时对话
- 支持清空对话历史

## 移动端适配

- 断点：`640px`
- 移动端使用抽屉式侧栏（通过汉堡菜单触发）
- 视口高度使用 `100svh` 单位适配移动浏览器
- 侧栏图标使用图片资源（`photo/` 目录下的 PNG 文件）

## 配置文件

### 数据库配置
编辑 `API/config.php` 或使用环境变量：
- `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASS`, `DB_NAME`

### Dify AI 配置
编辑 `html/chat.html` 中的 `API_KEY` 常量。

## 安全注意事项

- 生产环境务必修改数据库密码
- 不要将包含敏感信息的配置文件提交到 Git（`.gitignore` 已排除）
- API 已实现 CORS 处理，所有接口支持跨域
- PDO 使用预编译语句防止 SQL 注入
- Markdown 渲染使用 DOMPurify 防止 XSS 攻击

## 部署建议

- 云服务器推荐使用宝塔面板进行 LNMP 环境配置
- 需要开启端口：80/443（HTTP/HTTPS）
- 生产环境建议配置 SSL 证书（Let's Encrypt）
- 首次部署访问 `/API/db_test.php` 初始化数据库表
