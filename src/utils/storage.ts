import { MessageType, Message } from '@/types/messages'

export async function getStorage<T>(keys: string | string[]): Promise<T> {
  return new Promise((resolve) => {
    chrome.storage.local.get(keys, (result) => {
      resolve(result as T)
    })
  })
}

export async function setStorage(data: Record<string, unknown>): Promise<void> {
  return new Promise((resolve) => {
    chrome.storage.local.set(data, resolve)
  })
}

export async function clearStorage(): Promise<void> {
  return new Promise((resolve) => {
    chrome.storage.local.clear(resolve)
  })
}

export async function exportConfig(): Promise<string> {
  return new Promise((resolve) => {
    chrome.storage.local.get(null, (result) => {
      resolve(JSON.stringify(result, null, 2))
    })
  })
}

export async function importConfig(configStr: string): Promise<{ success: boolean; error?: string }> {
  try {
    const config = JSON.parse(configStr)
    return new Promise((resolve) => {
      chrome.storage.local.set(config, () => {
        resolve({ success: true })
      })
    })
  } catch (error) {
    return { success: false, error: 'Invalid JSON' }
  }
}

export async function sendMessage<T>(message: Message): Promise<T> {
  return new Promise((resolve) => {
    chrome.runtime.sendMessage(message, (response) => {
      resolve(response as T)
    })
  })
}
