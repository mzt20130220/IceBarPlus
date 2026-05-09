chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  switch (message.type) {
    case 'GET_STORAGE':
      chrome.storage.local.get(message.payload, result => sendResponse(result));
      return true;
    case 'SET_STORAGE':
      chrome.storage.local.set(message.payload, () => sendResponse({ success: true }));
      return true;
    case 'EXPORT_CONFIG':
      chrome.storage.local.get(null, result => sendResponse({ data: JSON.stringify(result, null, 2) }));
      return true;
    case 'IMPORT_CONFIG':
      try {
        const config = JSON.parse(message.payload);
        chrome.storage.local.set(config, () => sendResponse({ success: true }));
      } catch {
        sendResponse({ success: false, error: 'Invalid JSON' });
      }
      return true;
    default:
      sendResponse({ error: 'Unknown message type' });
  }
});

chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.local.set({
    config: {
      theme: 'system',
      displayMode: 'fixed',
      enabledModules: ['request', 'sql', 'xss', 'csrf', 'replay', 'headers'],
      requestTimeout: 30000,
      maxHistorySize: 100,
      autoSyncTheme: true
    }
  });
});