import { useState, useEffect } from 'react'

export function HeadersModule() {
  const [headers, setHeaders] = useState<Record<string, string>>({})
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchHeaders = async () => {
      try {
        const response = await fetch(window.location.href, { method: 'HEAD' })
        const headerObj: Record<string, string> = {}
        response.headers.forEach((value, key) => {
          headerObj[key] = value
        })
        setHeaders(headerObj)
      } catch {
        setHeaders({})
      } finally {
        setIsLoading(false)
      }
    }

    fetchHeaders()
  }, [])

  const securityHeaders = [
    'Content-Security-Policy',
    'X-Content-Type-Options',
    'X-Frame-Options',
    'X-XSS-Protection',
    'Strict-Transport-Security',
    'Referrer-Policy',
    'Permissions-Policy',
  ]

  const getHeaderStatus = (headerName: string): 'present' | 'missing' | 'weak' => {
    const lowerName = headerName.toLowerCase()
    const headerValue = headers[headerName]

    if (!headerValue) return 'missing'

    switch (lowerName) {
      case 'content-security-policy':
        return headerValue.includes('unsafe-inline') || headerValue.includes('unsafe-eval') ? 'weak' : 'present'
      case 'x-frame-options':
        return headerValue === 'DENY' || headerValue === 'SAMEORIGIN' ? 'present' : 'weak'
      case 'strict-transport-security':
        return headerValue.includes('max-age=') ? 'present' : 'weak'
      default:
        return 'present'
    }
  }

  return (
    <div className="h-full flex flex-col p-4">
      {isLoading ? (
        <div className="flex items-center justify-center h-full">
          <div className="w-6 h-6 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : (
        <div className="flex-1 overflow-auto">
          <div className="mb-4">
            <h3 className="text-sm font-medium text-gray-300 mb-3">Security Headers</h3>
            <div className="space-y-2">
              {securityHeaders.map((header) => {
                const status = getHeaderStatus(header)
                return (
                  <div key={header} className="flex items-center justify-between p-2 bg-gray-800 rounded-lg">
                    <span className="text-sm text-gray-300">{header}</span>
                    <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                      status === 'present' ? 'bg-green-500/20 text-green-400' :
                      status === 'weak' ? 'bg-yellow-500/20 text-yellow-400' :
                      'bg-red-500/20 text-red-400'
                    }`}>
                      {status === 'present' ? 'Present' : status === 'weak' ? 'Weak' : 'Missing'}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-medium text-gray-300 mb-3">All Headers</h3>
            <div className="space-y-1">
              {Object.entries(headers).map(([key, value]) => (
                <div key={key} className="flex items-start p-2 bg-gray-800 rounded">
                  <span className="text-sm text-blue-400 font-medium min-w-[150px]">{key}:</span>
                  <span className="text-sm text-gray-300 break-all">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
