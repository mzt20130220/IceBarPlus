import { renderHook, act } from '@testing-library/react'
import { useConfig } from './useConfig'
import { getStorage, setStorage } from '@/utils/storage'

jest.mock('@/utils/storage')

describe('useConfig hook', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('should load default config when no stored config', async () => {
    ;(getStorage as jest.Mock).mockResolvedValue(undefined)
    
    const { result, waitForNextUpdate } = renderHook(() => useConfig())
    
    await waitForNextUpdate()
    
    expect(result.current.config.theme).toBe('system')
    expect(result.current.loading).toBe(false)
  })

  it('should load stored config', async () => {
    ;(getStorage as jest.Mock).mockResolvedValue({
      theme: 'dark',
      displayMode: 'floating',
      enabledModules: ['request', 'sql'],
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
    })
    
    const { result, waitForNextUpdate } = renderHook(() => useConfig())
    
    await waitForNextUpdate()
    
    expect(result.current.config.theme).toBe('dark')
    expect(result.current.config.displayMode).toBe('floating')
  })

  it('should update config', async () => {
    ;(getStorage as jest.Mock).mockResolvedValue(undefined)
    ;(setStorage as jest.Mock).mockResolvedValue()
    
    const { result, waitForNextUpdate } = renderHook(() => useConfig())
    
    await waitForNextUpdate()
    
    act(() => {
      result.current.updateConfig({ theme: 'light' })
    })
    
    expect(result.current.config.theme).toBe('light')
    expect(setStorage).toHaveBeenCalled()
  })

  it('should reset config to default', async () => {
    ;(getStorage as jest.Mock).mockResolvedValue({ theme: 'dark' })
    ;(setStorage as jest.Mock).mockResolvedValue()
    
    const { result, waitForNextUpdate } = renderHook(() => useConfig())
    
    await waitForNextUpdate()
    
    act(() => {
      result.current.resetConfig()
    })
    
    expect(result.current.config.theme).toBe('system')
    expect(setStorage).toHaveBeenCalled()
  })
})
