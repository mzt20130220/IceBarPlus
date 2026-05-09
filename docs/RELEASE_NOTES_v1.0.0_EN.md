# IceBarPlus v1.0.0 Release Notes

## 🎉 Official Release

We're excited to announce the official release of IceBarPlus v1.0.0! A powerful security testing extension built on Manifest V3, designed specifically for Microsoft Edge browser.

## ✨ Key Features

### Security Testing Modules
- **HTTP Request Tester** - Supports all HTTP methods (GET/POST/PUT/DELETE/PATCH/OPTIONS), custom headers and request body
- **SQL Injection Detector** - Automated vulnerability scanning with basic dictionary (15 payloads), advanced dictionary (30 payloads), and custom dictionary upload support
- **XSS Vulnerability Tester** - Preset payload library with context-aware testing
- **CSRF Token Analyzer** - Automatic token extraction from forms and meta tags, security assessment
- **Request Replay** - History management with one-click replay
- **Response Header Analyzer** - Security header detection (CSP, X-Content-Type-Options, HSTS, etc.)

### Proxy Management
- Support for direct connection, system proxy, manual proxy configuration, and PAC script
- Quick switch buttons: HTTP Proxy, HTTPS Proxy, SOCKS Proxy
- Preset security tools: 🐙 Burp Suite, ⚡ OWASP ZAP
- Automatic configuration saving to local storage

### User Interface
- Dark theme design, professional and eye-friendly
- Multi-tab navigation with clear module categorization
- Responsive layout for different screen sizes
- Configuration import/export support

### Keyboard Shortcuts
- `Ctrl+Shift+I` - Toggle popup window
- `Ctrl+Shift+S` - Send HTTP request
- `Ctrl+Shift+T` - Toggle theme
- `Ctrl+Shift+E` - Export configuration

## 🔧 Technical Implementation

- **Framework**: React 18 + TypeScript
- **Build Tool**: Vite 5
- **Styling**: Tailwind CSS 3
- **Browser Extension**: Manifest V3
- **Testing**: Jest (≥80% coverage)

## 🛡️ Security Features

- Strict Content Security Policy (CSP) configuration
- User input validation mechanism
- Principle of least privilege
- Compliant with browser security policies, no bypassing same-origin restrictions

## 📦 Installation

### Method 1: Load Unpacked Extension
1. Open Edge browser → `edge://extensions/`
2. Enable Developer mode
3. Click "Load unpacked"
4. Select the `dist` folder

### Method 2: Install CRX File
1. Download `dist.crx` file
2. Drag and drop to Edge extensions page

## 📖 Documentation

- **Installation Guide**: `docs/INSTALLATION.md`
- **User Guide**: `docs/USER_GUIDE.md`
- **Development Guide**: `docs/DEVELOPMENT.md`

## 🤝 Contributing

Issues and Pull Requests are welcome!

## 📄 License

MIT License

---

**Thank you for using IceBarPlus!** 🚀

Please feel free to report issues or suggest improvements!