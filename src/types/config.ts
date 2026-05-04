export interface AppConfig {
  theme: 'dark' | 'light' | 'system'
  displayMode: 'fixed' | 'floating'
  enabledModules: string[]
  shortcuts: ShortcutConfig
  requestTimeout: number
  maxHistorySize: number
  autoSyncTheme: boolean
}

export interface ShortcutConfig {
  togglePopup: string
  sendRequest: string
  clearHistory: string
  toggleTheme: string
  exportConfig: string
}

export interface ModuleConfig {
  id: string
  name: string
  description: string
  enabled: boolean
  icon: string
}

export const DEFAULT_CONFIG: AppConfig = {
  theme: 'system',
  displayMode: 'fixed',
  enabledModules: ['request', 'sql', 'xss', 'csrf', 'replay'],
  shortcuts: {
    togglePopup: 'Ctrl+Shift+I',
    sendRequest: 'Ctrl+Shift+S',
    clearHistory: 'Ctrl+Shift+X',
    toggleTheme: 'Ctrl+Shift+T',
    exportConfig: 'Ctrl+Shift+E',
  },
  requestTimeout: 30000,
  maxHistorySize: 100,
  autoSyncTheme: true,
}

export const MODULES: ModuleConfig[] = [
  { id: 'request', name: 'HTTP Request', description: 'Test HTTP requests', enabled: true, icon: '🔌' },
  { id: 'sql', name: 'SQL Injection', description: 'Detect SQL injection vulnerabilities', enabled: true, icon: '💉' },
  { id: 'xss', name: 'XSS Testing', description: 'Test for XSS vulnerabilities', enabled: true, icon: '⚡' },
  { id: 'csrf', name: 'CSRF Analysis', description: 'Analyze CSRF tokens', enabled: true, icon: '🔒' },
  { id: 'replay', name: 'Request Replay', description: 'Replay and modify requests', enabled: true, icon: '🔄' },
  { id: 'headers', name: 'Header Analyzer', description: 'Extract and analyze response headers', enabled: true, icon: '📋' },
]
