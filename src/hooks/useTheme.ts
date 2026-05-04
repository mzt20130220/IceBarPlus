import { useState, useEffect, useCallback } from 'react'
import { useConfig } from './useConfig'

export function useTheme() {
  const { config, updateConfig } = useConfig()
  const [currentTheme, setCurrentTheme] = useState<'dark' | 'light'>('dark')

  useEffect(() => {
    const getSystemTheme = (): 'dark' | 'light' => {
      if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
        return 'dark'
      }
      return 'light'
    }

    const appliedTheme = config.theme === 'system' ? getSystemTheme() : config.theme
    setCurrentTheme(appliedTheme)
    document.documentElement.classList.toggle('dark', appliedTheme === 'dark')
  }, [config.theme])

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
    const handleChange = () => {
      if (config.theme === 'system') {
        const newTheme = mediaQuery.matches ? 'dark' : 'light'
        setCurrentTheme(newTheme)
        document.documentElement.classList.toggle('dark', newTheme === 'dark')
      }
    }

    mediaQuery.addEventListener('change', handleChange)
    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [config.theme])

  const toggleTheme = useCallback(async () => {
    const themes: ('dark' | 'light' | 'system')[] = ['dark', 'light', 'system']
    const currentIndex = themes.indexOf(config.theme)
    const nextTheme = themes[(currentIndex + 1) % themes.length]
    await updateConfig({ theme: nextTheme })
  }, [config.theme, updateConfig])

  return { currentTheme, configTheme: config.theme, toggleTheme }
}
