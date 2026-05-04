function extractCsrfTokens() {
  const tokens = [];
  document.querySelectorAll('meta[name*="csrf"], meta[name*="token"]').forEach(tag => {
    const content = tag.getAttribute('content');
    if (content) tokens.push(content);
  });
  document.querySelectorAll('form input[type="hidden"]').forEach(input => {
    const name = input.getAttribute('name');
    if (name && (name.toLowerCase().includes('csrf') || name.toLowerCase().includes('token'))) {
      const value = input.getAttribute('value');
      if (value) tokens.push(value);
    }
  });
  return tokens;
}

window.addEventListener('message', event => {
  if (event.source !== window || !event.data?.icebarplus) return;
  switch (event.data.type) {
    case 'EXTRACT_CSRF':
      extractCsrfTokens();
      break;
  }
});

document.addEventListener('DOMContentLoaded', extractCsrfTokens);