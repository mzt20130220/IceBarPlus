export function setupCommandListener() {
  chrome.commands.onCommand.addListener((command) => {
    switch (command) {
      case 'toggle-popup':
        chrome.action.openPopup()
        break
      case 'send-request':
        chrome.runtime.sendMessage({ type: 'SEND_REQUEST' })
        break
      case 'clear-history':
        chrome.runtime.sendMessage({ type: 'CLEAR_HISTORY' })
        break
      case 'toggle-theme':
        chrome.runtime.sendMessage({ type: 'TOGGLE_THEME' })
        break
      case 'export-config':
        chrome.runtime.sendMessage({ type: 'EXPORT_CONFIG' })
        break
    }
  })
}
