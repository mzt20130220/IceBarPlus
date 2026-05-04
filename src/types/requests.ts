export interface RequestData {
  id: string
  url: string
  method: string
  headers?: Record<string, string>
  body?: string
  params?: Record<string, string>
  status?: number
  responseTime?: number
  timestamp: number
  type: string
}

export interface ResponseData {
  status: number
  statusText: string
  headers: Record<string, string>
  body: string
  bodySize: number
  responseTime: number
}

export interface HttpMethod {
  value: string
  label: string
  color: string
}

export const HTTP_METHODS: HttpMethod[] = [
  { value: 'GET', label: 'GET', color: 'text-blue-500' },
  { value: 'POST', label: 'POST', color: 'text-green-500' },
  { value: 'PUT', label: 'PUT', color: 'text-yellow-500' },
  { value: 'DELETE', label: 'DELETE', color: 'text-red-500' },
  { value: 'PATCH', label: 'PATCH', color: 'text-purple-500' },
  { value: 'OPTIONS', label: 'OPTIONS', color: 'text-gray-500' },
  { value: 'HEAD', label: 'HEAD', color: 'text-cyan-500' },
  { value: 'TRACE', label: 'TRACE', color: 'text-orange-500' },
]
