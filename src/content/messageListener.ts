export function setupContentMessageListener() {
  window.addEventListener('message', (event) => {
    if (event.source !== window) return
    if (!event.data || typeof event.data !== 'object') return
    if (!event.data.icebarplus) return

    const { type, payload } = event.data

    switch (type) {
      case 'EXTRACT_CSRF':
        extractCsrfTokens()
        break
      case 'INJECT_SCRIPT':
        executeScript(payload)
        break
      case 'MODIFY_REQUEST':
        modifyRequest(payload)
        break
    }
  })
}

function executeScript(script: string): void {
  try {
    const scriptEl = document.createElement('script')
    scriptEl.textContent = script
    document.head.appendChild(scriptEl)
    scriptEl.remove()
  } catch {
    console.error('Failed to execute injected script')
  }
}

function modifyRequest(options: unknown): void {
  console.log('Modifying request:', options)
}
