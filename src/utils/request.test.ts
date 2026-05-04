import { sendHttpRequest, parseUrlParams, formatHeaders } from './request'
import { RequestData } from '@/types/requests'

global.fetch = jest.fn()

describe('request utilities', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('parseUrlParams should extract query parameters', () => {
    const params = parseUrlParams('https://example.com/api?foo=bar&baz=qux')
    expect(params).toEqual({ foo: 'bar', baz: 'qux' })
  })

  it('parseUrlParams should return empty object for no parameters', () => {
    const params = parseUrlParams('https://example.com/api')
    expect(params).toEqual({})
  })

  it('formatHeaders should parse header string', () => {
    const headers = formatHeaders('Content-Type: application/json\nAuthorization: Bearer token')
    expect(headers).toEqual({
      'Content-Type': 'application/json',
      'Authorization': 'Bearer token',
    })
  })

  it('formatHeaders should handle empty string', () => {
    const headers = formatHeaders('')
    expect(headers).toEqual({})
  })

  it('sendHttpRequest should make GET request', async () => {
    ;(fetch as jest.Mock).mockResolvedValue({
      status: 200,
      statusText: 'OK',
      headers: new Map([['Content-Type', 'application/json']]),
      text: jest.fn().mockResolvedValue('{"message": "Hello"}'),
    })

    const request: RequestData = {
      id: '1',
      url: 'https://example.com/api',
      method: 'GET',
      timestamp: Date.now(),
      type: 'xmlhttprequest',
    }

    const response = await sendHttpRequest(request)
    expect(response.status).toBe(200)
    expect(response.body).toBe('{"message": "Hello"}')
  })

  it('sendHttpRequest should handle errors', async () => {
    ;(fetch as jest.Mock).mockRejectedValue(new Error('Network error'))

    const request: RequestData = {
      id: '1',
      url: 'https://example.com/api',
      method: 'GET',
      timestamp: Date.now(),
      type: 'xmlhttprequest',
    }

    const response = await sendHttpRequest(request)
    expect(response.status).toBe(0)
    expect(response.body).toBe('Network error')
  })
})
