import { detectSQLInjection, testXSS, analyzeCSRF, validateInput } from './security'

describe('security utilities', () => {
  describe('detectSQLInjection', () => {
    it('should detect SQL error patterns', () => {
      const response = 'You have an error in your SQL syntax'
      const results = detectSQLInjection(response)
      expect(results.length).toBeGreaterThan(0)
      expect(results[0].vulnerable).toBe(true)
    })

    it('should not detect vulnerabilities in clean response', () => {
      const response = '{"success": true, "data": []}'
      const results = detectSQLInjection(response)
      expect(results.length).toBe(0)
    })
  })

  describe('testXSS', () => {
    it('should detect script tag payload', () => {
      const result = testXSS('<script>alert(1)</script>', 'input')
      expect(result.vulnerable).toBe(true)
      expect(result.confidence).toBe(0.9)
    })

    it('should detect event handler payload', () => {
      const result = testXSS('<img src=x onerror=alert(1)>', 'input')
      expect(result.vulnerable).toBe(true)
    })

    it('should not detect safe payload', () => {
      const result = testXSS('Hello World', 'input')
      expect(result.vulnerable).toBe(false)
      expect(result.confidence).toBe(0.1)
    })
  })

  describe('analyzeCSRF', () => {
    it('should find CSRF token', () => {
      const tokens = ['csrf-token-value']
      const result = analyzeCSRF(tokens, {})
      expect(result.tokenFound).toBe(true)
      expect(result.tokenValue).toBe('csrf-token-value')
    })

    it('should detect secure configuration', () => {
      const tokens = ['csrf-token-value']
      const headers = {
        'set-cookie': 'session=abc; SameSite=Strict; Secure',
      }
      const result = analyzeCSRF(tokens, headers)
      expect(result.isSecure).toBe(true)
    })

    it('should detect missing token', () => {
      const result = analyzeCSRF([], {})
      expect(result.tokenFound).toBe(false)
    })
  })

  describe('validateInput', () => {
    it('should validate empty input', () => {
      const result = validateInput('')
      expect(result.valid).toBe(false)
      expect(result.error).toBe('Input cannot be empty')
    })

    it('should detect dangerous patterns', () => {
      const result = validateInput('<script>alert(1)</script>')
      expect(result.valid).toBe(false)
    })

    it('should validate safe input', () => {
      const result = validateInput('safe input')
      expect(result.valid).toBe(true)
    })
  })
})
