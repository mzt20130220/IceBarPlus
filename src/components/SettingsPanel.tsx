import { useState } from 'react'
import { useConfig } from '@/hooks/useConfig'
import { MODULES, DEFAULT_CONFIG } from '@/types/config'
import { exportConfig, importConfig } from '@/utils/storage'

export function SettingsPanel({ onClose }: { onClose: () => void }) {
  const { config, updateConfig, resetConfig } = useConfig()
  const [importText, setImportText] = useState('')
  const [importStatus, setImportStatus] = useState<'success' | 'error' | null>(null)

  const handleModuleToggle = (moduleId: string) => {
    const enabledModules = config.enabledModules.includes(moduleId)
      ? config.enabledModules.filter(id => id !== moduleId)
      : [...config.enabledModules, moduleId]
    updateConfig({ enabledModules })
  }

  const handleExport = async () => {
    const data = await exportConfig()
    const blob = new Blob([data], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'icebarplus-config.json'
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleImport = async () => {
    const result = await importConfig(importText)
    if (result.success) {
      setImportStatus('success')
      setTimeout(() => setImportStatus(null), 3000)
    } else {
      setImportStatus('error')
      setTimeout(() => setImportStatus(null), 3000)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-gray-800 rounded-lg w-[500px] max-h-[80vh] overflow-auto">
        <div className="flex items-center justify-between p-4 border-b border-gray-700">
          <h2 className="text-lg font-medium text-white">Settings</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="p-4 space-y-6">
          <div>
            <h3 className="text-sm font-medium text-gray-300 mb-3">Theme</h3>
            <div className="flex gap-2">
              {(['dark', 'light', 'system'] as const).map((theme) => (
                <button
                  key={theme}
                  onClick={() => updateConfig({ theme })}
                  className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    config.theme === theme
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                  }`}
                >
                  {theme.charAt(0).toUpperCase() + theme.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-medium text-gray-300 mb-3">Display Mode</h3>
            <div className="flex gap-2">
              {(['fixed', 'floating'] as const).map((mode) => (
                <button
                  key={mode}
                  onClick={() => updateConfig({ displayMode: mode })}
                  className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    config.displayMode === mode
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                  }`}
                >
                  {mode.charAt(0).toUpperCase() + mode.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-medium text-gray-300 mb-3">Modules</h3>
            <div className="grid grid-cols-2 gap-2">
              {MODULES.map((module) => (
                <div
                  key={module.id}
                  className="flex items-center justify-between p-2 bg-gray-700 rounded-lg"
                >
                  <div>
                    <div className="text-sm text-white">{module.icon} {module.name}</div>
                    <div className="text-xs text-gray-400">{module.description}</div>
                  </div>
                  <button
                    onClick={() => handleModuleToggle(module.id)}
                    className={`relative w-12 h-6 rounded-full transition-colors ${
                      config.enabledModules.includes(module.id) ? 'bg-blue-600' : 'bg-gray-600'
                    }`}
                  >
                    <span
                      className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${
                        config.enabledModules.includes(module.id) ? 'translate-x-7' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-medium text-gray-300 mb-3">Configuration</h3>
            <div className="space-y-3">
              <button
                onClick={handleExport}
                className="w-full px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors"
              >
                Export Config
              </button>
              <div>
                <textarea
                  value={importText}
                  onChange={(e) => setImportText(e.target.value)}
                  placeholder="Paste exported config..."
                  className="w-full h-24 px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 resize-none"
                />
                <button
                  onClick={handleImport}
                  disabled={!importText.trim()}
                  className="w-full mt-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white rounded-lg transition-colors"
                >
                  Import Config
                </button>
                {importStatus === 'success' && (
                  <div className="mt-2 p-2 bg-green-500/20 text-green-400 text-sm rounded">
                    Config imported successfully!
                  </div>
                )}
                {importStatus === 'error' && (
                  <div className="mt-2 p-2 bg-red-500/20 text-red-400 text-sm rounded">
                    Failed to import config. Invalid JSON.
                  </div>
                )}
              </div>
            </div>
          </div>

          <div>
            <button
              onClick={() => {
                resetConfig()
                onClose()
              }}
              className="w-full px-4 py-2 bg-red-600/20 hover:bg-red-600/30 text-red-400 rounded-lg transition-colors"
            >
              Reset to Defaults
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
