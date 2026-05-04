import { MessageType, Message } from '@/types/messages'

export function setupMessageListener() {
  chrome.runtime.onMessage.addListener((message: Message, sender, sendResponse) => {
    switch (message.type) {
      case MessageType.GET_STORAGE:
        chrome.storage.local.get(message.payload, (result) => {
          sendResponse(result)
        })
        return true
      case MessageType.SET_STORAGE:
        chrome.storage.local.set(message.payload, () => {
          sendResponse({ success: true })
        })
        return true
      case MessageType.CLEAR_STORAGE:
        chrome.storage.local.clear(() => {
          sendResponse({ success: true })
        })
        return true
      case MessageType.EXPORT_CONFIG:
        chrome.storage.local.get(null, (result) => {
          const dataStr = JSON.stringify(result, null, 2)
          sendResponse({ data: dataStr })
        })
        return true
      case MessageType.IMPORT_CONFIG:
        try {
          const config = JSON.parse(message.payload)
          chrome.storage.local.set(config, () => {
            sendResponse({ success: true })
          })
        } catch {
          sendResponse({ success: false, error: 'Invalid JSON' })
        }
        return true
      case MessageType.GET_ACTIVE_TAB:
        chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
          sendResponse(tabs[0])
        })
        return true
      case MessageType.INJECT_SCRIPT:
        chrome.scripting.executeScript({
          target: { tabId: sender?.tab?.id ?? 0 },
          func: message.payload,
        }, () => {
          sendResponse({ success: true })
        })
        return true
      default:
        sendResponse({ error: 'Unknown message type' })
    }
  })
}
