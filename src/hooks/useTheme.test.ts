import { renderHook, act } from '@testing-library/react'
import { useTheme } from './useTheme'
import { useConfig } from './useConfig'

jest.mock('./useConfig')

describe('useTheme hook', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('should apply dark theme', () => {
    ;(useConfig as jest.Mock).mockReturnValue({
      config: { theme: 'dark' },
      updateConfig: jest.fn(),
    })

    const { result } = renderHook(() => useTheme())
    
    expect(result.current.currentTheme).toBe('dark')
    expect(document.documentElement.classList.contains('dark')).toBe(true)
  })

  it('should apply light theme', () => {
    ;(useConfig as jest.Mock).mockReturnValue({
      config: { theme: 'light' },
      updateConfig: jest.fn(),
    })

    const { result } = renderHook(() => useTheme())
    
    expect(result.current.currentTheme).toBe('light')
    expect(document.documentElement.classList.contains('dark')).toBe(false)
  })

  it('should toggle theme', () => {
    const updateConfig = jest.fn()
    ;(useConfig as jest.Mock).mockReturnValue({
      config: { theme: 'dark' },
      updateConfig,
    })

    const { result } = renderHook(() => useTheme())
    
    act(() => {
      result.current.toggleTheme()
    })
    
    expect(updateConfig).toHaveBeenCalledWith({ theme: 'light' })
  })
})
