import { getStorage, setStorage, clearStorage, exportConfig, importConfig } from './storage'

jest.mock('chrome', () => ({
  storage: {
    local: {
      get: jest.fn((keys, callback) => callback({ test: 'data' })),
      set: jest.fn((data, callback) => callback()),
      clear: jest.fn((callback) => callback()),
    },
  },
  runtime: {
    sendMessage: jest.fn((message, callback) => callback({ data: 'test' })),
  },
}))

describe('storage utilities', () => {
  it('getStorage should retrieve data', async () => {
    const result = await getStorage('test')
    expect(result).toEqual({ test: 'data' })
  })

  it('setStorage should store data', async () => {
    await setStorage({ key: 'value' })
    expect(chrome.storage.local.set).toHaveBeenCalledWith({ key: 'value' }, expect.any(Function))
  })

  it('clearStorage should clear data', async () => {
    await clearStorage()
    expect(chrome.storage.local.clear).toHaveBeenCalledWith(expect.any(Function))
  })

  it('exportConfig should export all data', async () => {
    const result = await exportConfig()
    expect(result).toBeDefined()
  })

  it('importConfig should import valid JSON', async () => {
    const result = await importConfig('{"test": "data"}')
    expect(result.success).toBe(true)
  })

  it('importConfig should reject invalid JSON', async () => {
    const result = await importConfig('invalid json')
    expect(result.success).toBe(false)
    expect(result.error).toBe('Invalid JSON')
  })
})
