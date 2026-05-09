# IceBarPlus v1.0.0 发布说明

## 🎉 正式发布

我们很高兴地宣布 IceBarPlus 1.0.0 正式发布！这是一款基于 Manifest V3 构建的强大安全测试工具，专为 Microsoft Edge 浏览器设计。

## ✨ 核心功能

### 安全测试模块
- **HTTP 请求测试器** - 支持所有 HTTP 方法（GET/POST/PUT/DELETE/PATCH/OPTIONS），自定义 headers 和请求体
- **SQL 注入检测** - 自动化漏洞扫描，支持基础字典（15个payload）、高级字典（30个payload）和自定义字典上传
- **XSS 漏洞测试** - 预设 payload 库，上下文感知测试
- **CSRF 令牌分析** - 自动从表单和 meta 标签提取令牌，安全性评估
- **请求重放** - 历史记录管理，一键重放功能
- **响应头分析器** - 安全头部检测（CSP、X-Content-Type-Options、HSTS等）

### 代理管理
- 支持直连模式、系统代理、手动配置代理、PAC脚本
- 快速切换按钮：HTTP代理、HTTPS代理、SOCKS代理
- 预设安全测试工具：🐙 Burp Suite、⚡ OWASP ZAP
- 配置自动保存到本地存储

### 用户界面
- 深色主题设计，护眼且专业
- 多标签导航，模块分类清晰
- 响应式布局，适配不同屏幕尺寸
- 支持配置导入/导出

### 快捷键支持
- `Ctrl+Shift+I` - 切换弹出窗口
- `Ctrl+Shift+S` - 发送 HTTP 请求
- `Ctrl+Shift+T` - 切换主题
- `Ctrl+Shift+E` - 导出配置

## 🔧 技术实现

- **框架**: React 18 + TypeScript
- **构建工具**: Vite 5
- **样式**: Tailwind CSS 3
- **浏览器扩展规范**: Manifest V3
- **测试框架**: Jest（测试覆盖率 ≥80%）

## 🛡️ 安全特性

- 严格的内容安全策略（CSP）配置
- 用户输入验证机制
- 最小权限原则
- 符合浏览器安全策略，不绕过同源限制

## 📦 安装方式

### 方法一：加载已解压的扩展
1. 打开 Edge 浏览器 → `edge://extensions/`
2. 启用开发者模式
3. 点击"加载已解压的扩展"
4. 选择 `dist` 文件夹

### 方法二：安装 CRX 文件
1. 下载 `dist.crx` 文件
2. 拖放到 Edge 扩展页面

## 📖 文档

- **安装指南**: `docs/INSTALLATION.md`
- **使用手册**: `docs/USER_GUIDE.md`
- **开发文档**: `docs/DEVELOPMENT.md`

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📄 许可证

MIT License

---

**感谢使用 IceBarPlus！** 🚀

如果您遇到任何问题或有改进建议，请随时反馈！