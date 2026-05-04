import { useState, useEffect } from 'react'
import { AppConfig, DEFAULT_CONFIG } from '@/types/config'
import { getStorage, setStorage } from '@/utils/storage'

export function useConfig() {
  const [config, setConfig] = useState<AppConfig>(DEFAULT_CONFIG)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadConfig()
  }, [])

  async function loadConfig() {
    try {
      const stored = await getStorage<AppConfig>('config')
      if (stored) {
        setConfig(stored)
      }
    } catch {
      setConfig(DEFAULT_CONFIG)
    } finally {
      setLoading(false)
    }
  }

  async function updateConfig(newConfig: Partial<AppConfig>) {
    const updated = { ...config, ...newConfig }
    setConfig(updated)
    await setStorage({ config: updated })
  }

  async function resetConfig() {
    setConfig(DEFAULT_CONFIG)
    await setStorage({ config: DEFAULT_CONFIG })
  }

  return { config, loading, updateConfig, resetConfig }
}
