import { RequestData, ResponseData } from '@/types/requests'

export async function sendHttpRequest(request: RequestData): Promise<ResponseData> {
  const startTime = Date.now()
  
  try {
    const url = new URL(request.url)
    if (request.params) {
      Object.entries(request.params).forEach(([key, value]) => {
        url.searchParams.set(key, value)
      })
    }

    const response = await fetch(url.toString(), {
      method: request.method,
      headers: request.headers,
      body: request.body,
      credentials: 'include',
    })

    const headers: Record<string, string> = {}
    response.headers.forEach((value, key) => {
      headers[key] = value
    })

    const body = await response.text()

    return {
      status: response.status,
      statusText: response.statusText,
      headers,
      body,
      bodySize: body.length,
      responseTime: Date.now() - startTime,
    }
  } catch (error) {
    return {
      status: 0,
      statusText: 'Error',
      headers: {},
      body: error instanceof Error ? error.message : 'Unknown error',
      bodySize: 0,
      responseTime: Date.now() - startTime,
    }
  }
}

export function parseUrlParams(url: string): Record<string, string> {
  const params: Record<string, string> = {}
  const urlObj = new URL(url)
  urlObj.searchParams.forEach((value, key) => {
    params[key] = value
  })
  return params
}

export function formatHeaders(headers: string): Record<string, string> {
  const result: Record<string, string> = {}
  const lines = headers.split('\n')
  lines.forEach(line => {
    const [key, ...valueParts] = line.split(':')
    if (key && valueParts.length > 0) {
      result[key.trim()] = valueParts.join(':').trim()
    }
  })
  return result
}
