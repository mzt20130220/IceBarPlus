export interface SQLInjectionResult {
  vulnerable: boolean
  payload: string
  pattern: string
  confidence: number
}

export interface XSSResult {
  vulnerable: boolean
  payload: string
  context: string
  confidence: number
}

export interface CSRFResult {
  tokenFound: boolean
  tokenValue: string
  tokenLocation: string
  isSecure: boolean
}

const SQL_PAYLOADS = [
  "' OR '1'='1",
  "' OR 1=1--",
  "' UNION SELECT NULL, NULL--",
  "'; DROP TABLE users--",
  "' OR EXISTS(SELECT * FROM users)--",
]

const SQL_PATTERNS = [
  /You have an error in your SQL syntax/,
  /MySQL server version for the right syntax/,
  /SQL syntax/,
  /Database error/,
  /ODBC.*Error/,
  /PostgreSQL.*ERROR/,
]

const XSS_PAYLOADS = [
  '<script>alert(1)</script>',
  '<img src=x onerror=alert(1)>',
  '<svg/onload=alert(1)>',
  '\"><script>alert(1)</script>',
  "' onmouseover=alert(1) '",
]

export function detectSQLInjection(response: string): SQLInjectionResult[] {
  const results: SQLInjectionResult[] = []
  
  SQL_PATTERNS.forEach((pattern, index) => {
    if (pattern.test(response)) {
      results.push({
        vulnerable: true,
        payload: SQL_PAYLOADS[index % SQL_PAYLOADS.length],
        pattern: pattern.toString(),
        confidence: 0.85,
      })
    }
  })
  
  return results
}

export function testXSS(payload: string, context: string): XSSResult {
  const scriptPatterns = [
    /<script[^>]*>.*<\/script>/i,
    /on\w+\s*=\s*["']?[^"']*["']?/i,
    /javascript:/i,
  ]
  
  const containsScript = scriptPatterns.some(pattern => pattern.test(payload))
  
  return {
    vulnerable: containsScript,
    payload,
    context,
    confidence: containsScript ? 0.9 : 0.1,
  }
}

export function analyzeCSRF(tokens: string[], headers: Record<string, string>): CSRFResult {
  const tokenValue = tokens[0] || ''
  const hasToken = tokens.length > 0
  const hasSameSite = headers['set-cookie']?.includes('SameSite=Strict') || 
                      headers['set-cookie']?.includes('SameSite=Lax')
  const hasSecure = headers['set-cookie']?.includes('Secure')
  
  return {
    tokenFound: hasToken,
    tokenValue,
    tokenLocation: hasToken ? 'form' : 'not found',
    isSecure: hasSameSite && hasSecure,
  }
}

export function validateInput(input: string): { valid: boolean; error?: string } {
  if (!input || input.trim() === '') {
    return { valid: false, error: 'Input cannot be empty' }
  }
  
  const dangerousPatterns = [
    /<script/i,
    /javascript:/i,
    /on\w+\s*=/i,
    /eval\(/i,
    /document\.cookie/i,
    /localStorage/i,
  ]
  
  for (const pattern of dangerousPatterns) {
    if (pattern.test(input)) {
      return { valid: false, error: 'Input contains potentially dangerous content' }
    }
  }
  
  return { valid: true }
}
