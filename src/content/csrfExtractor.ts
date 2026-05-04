export function extractCsrfTokens(): string[] {
  const tokens: string[] = []
  
  const metaTags = document.querySelectorAll('meta[name*="csrf"], meta[name*="token"]')
  metaTags.forEach(tag => {
    const content = tag.getAttribute('content')
    if (content) {
      tokens.push(content)
    }
  })

  const forms = document.querySelectorAll('form')
  forms.forEach(form => {
    const inputs = form.querySelectorAll('input[type="hidden"]')
    inputs.forEach(input => {
      const name = input.getAttribute('name')
      if (name && (name.toLowerCase().includes('csrf') || name.toLowerCase().includes('token'))) {
        const value = input.getAttribute('value')
        if (value) {
          tokens.push(value)
        }
      }
    })
  })

  return tokens
}
