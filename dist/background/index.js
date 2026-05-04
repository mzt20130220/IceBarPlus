const requestHistory = [];
chrome.webRequest.onBeforeRequest.addListener(details => {
  requestHistory.push({
    id: details.requestId.toString(),
    url: details.url,
    method: details.method,
    timestamp: Date.now(),
    type: details.type
  });
  if (requestHistory.length > 100) requestHistory.shift();
}, { urls: ['<all_urls>'] }, ['requestBody']);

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

chrome.commands.onCommand.addListener(command => {
  switch (command) {
    case 'toggle-popup':
      chrome.action.openPopup();
      break;
    case 'export-config':
      chrome.storage.local.get(null, result => {
        const blob = new Blob([JSON.stringify(result, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        chrome.downloads.download({ url, filename: 'icebarplus-config.json' });
      });
      break;
  }
});

chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.local.set({
    config: {
      theme: 'system',
      displayMode: 'fixed',
      enabledModules: ['request', 'sql', 'xss', 'csrf', 'replay', 'headers'],
      shortcuts: { togglePopup: 'Ctrl+Shift+I', sendRequest: 'Ctrl+Shift+S', clearHistory: 'Ctrl+Shift+X', toggleTheme: 'Ctrl+Shift+T', exportConfig: 'Ctrl+Shift+E' },
      requestTimeout: 30000,
      maxHistorySize: 100,
      autoSyncTheme: true
    }
  });
});