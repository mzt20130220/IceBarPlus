import { setupContentMessageListener } from '@/content/messageListener'
import { extractCsrfTokens } from '@/content/csrfExtractor'

setupContentMessageListener()

document.addEventListener('DOMContentLoaded', () => {
  extractCsrfTokens()
})
