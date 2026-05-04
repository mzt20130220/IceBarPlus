# IceBarPlus 开发文档

## 概述

IceBarPlus 是一款基于 Manifest V3 构建的强大的 Microsoft Edge 浏览器安全测试工具。它提供全面的 Web 安全测试功能，包括 HTTP 请求测试、SQL 注入检测、XSS 漏洞测试、CSRF 令牌分析等。

## 项目结构

```
src/
├── background/          # 后台脚本
│   ├── commandHandler.ts    # 键盘快捷键处理器
│   ├── index.ts             # 后台入口点
│   ├── messageHandler.ts    # 模块间通信
│   └── requestInterceptor.ts # HTTP 请求监控
├── components/          # React 组件
│   ├── CSRFModule.tsx       # CSRF 令牌分析模块
│   ├── Header.tsx           # 顶部头部组件
│   ├── HeadersModule.tsx    # 响应头分析器
│   ├── ReplayModule.tsx     # 请求重放功能
│   ├── RequestModule.tsx    # HTTP 请求测试器
│   ├── SQLModule.tsx        # SQL 注入测试器
│   ├── SettingsPanel.tsx    # 设置模态框
│   ├── Toolbar.tsx          # 导航工具栏
│   └── XSSModule.tsx        # XSS 漏洞测试器
├── content/             # 内容脚本
│   ├── csrfExtractor.ts     # 从 DOM 提取 CSRF 令牌
│   ├── index.ts             # 内容脚本入口
│   └── messageListener.ts   # 监听来自弹出窗口的消息
├── hooks/               # React 自定义 hooks
│   ├── useConfig.ts         # 配置管理
│   ├── useRequestHistory.ts # 请求历史状态
│   └── useTheme.ts          # 主题管理
├── popup/               # 弹出窗口 UI
│   ├── App.tsx              # 主弹出组件
│   ├── index.css            # 全局样式
│   ├── index.html           # 弹出窗口 HTML
│   └── index.tsx            # 弹出窗口入口点
├── types/               # TypeScript 类型
│   ├── config.ts            # 配置类型
│   ├── messages.ts          # 消息类型
│   └── requests.ts          # 请求/响应类型
├── utils/               # 工具函数
│   ├── request.ts           # HTTP 请求工具
│   ├── security.ts          # 安全测试工具
│   └── storage.ts           # Chrome 存储工具
└── manifest.json        # 扩展清单
```

## 技术栈

- **框架**: React 18
- **语言**: TypeScript
- **构建工具**: Vite 5
- **样式**: Tailwind CSS 3
- **测试**: Jest
- **清单**: V3

## 开发设置

### 前置条件

- Node.js 18+
- npm 9+

### 安装

```bash
npm install
```

### 开发

```bash
npm run dev
```

### 构建

```bash
npm run build
```

### 测试

```bash
npm test
```

### 代码检查

```bash
npm run lint
```

## 主要功能

### 1. HTTP 请求测试器
- 支持所有 HTTP 方法（GET、POST、PUT、DELETE、PATCH、OPTIONS、HEAD、TRACE）
- 自定义头部支持
- 请求体配置
- 实时响应分析

### 2. SQL 注入检测
- 自动 SQL 注入测试
- 基于模式的漏洞检测
- 多 payload 测试

### 3. XSS 漏洞测试
- Payload 注入测试
- 上下文感知测试（输入、URL、HTML、属性）
- 预设 payload 库

### 4. CSRF 令牌分析
- 自动从表单和 meta 标签提取令牌
- CSRF 保护的安全评估
- 令牌值显示

### 5. 请求重放
- 先前请求的历史记录
- 一键重放
- 修改并重放功能

### 6. 响应头分析器
- 安全头部检测
- 显示所有响应头
- 安全评估评级

## 架构

### 后台脚本

后台脚本处理：
- 命令快捷键
- 消息路由
- 请求拦截

### 内容脚本

内容脚本在网页上下文中运行：
- 提取 CSRF 令牌
- 必要时注入脚本
- 与弹出窗口通信

### 弹出窗口 UI

弹出窗口提供主用户界面：
- 多标签导航
- 主题切换（深色/浅色/系统）
- 设置面板
- 模块切换

### 状态管理

- **配置**: 存储在 Chrome 本地存储中
- **请求历史**: 会话期间存储在内存中
- **主题**: 通过 React hooks 管理，自动同步到系统

## 安全考虑

1. **输入验证**: 所有用户输入都经过验证以防止恶意代码执行
2. **内容安全策略**: 清单中严格的 CSP 规则
3. **权限**: 最小权限要求
4. **来源限制**: 请求遵循浏览器安全策略

## 浏览器兼容性

- Microsoft Edge 100+
- Chrome 100+
- 其他基于 Chromium 的浏览器

## 许可证

MIT License