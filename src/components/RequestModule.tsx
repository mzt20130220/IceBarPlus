import { useState } from 'react'
import { HTTP_METHODS, RequestData, ResponseData } from '@/types/requests'
import { sendHttpRequest } from '@/utils/request'
import { useRequestHistory } from '@/hooks/useRequestHistory'

export function RequestModule() {
  const { addRequest } = useRequestHistory()
  const [method, setMethod] = useState('GET')
  const [url, setUrl] = useState('')
  const [headers, setHeaders] = useState('')
  const [body, setBody] = useState('')
  const [response, setResponse] = useState<ResponseData | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const handleSend = async () => {
    if (!url.trim()) return
    
    setIsLoading(true)
    
    const requestData: RequestData = {
      id: Date.now().toString(),
      url: url.trim(),
      method,
      headers: headers ? Object.fromEntries(headers.split('\n').map(line => line.split(':').map(s => s.trim()))) : undefined,
      body: body || undefined,
      timestamp: Date.now(),
      type: 'xmlhttprequest',
    }

    const responseData = await sendHttpRequest(requestData)
    setResponse(responseData)
    addRequest(requestData, responseData)
    setIsLoading(false)
  }

  return (
    <div className="h-full flex flex-col">
      <div className="p-4 space-y-4">
        <div className="flex items-center gap-2">
          <select
            value={method}
            onChange={(e) => setMethod(e.target.value)}
            className="px-3 py-2 bg-gray-800 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-blue-500"
          >
            {HTTP_METHODS.map(m => (
              <option key={m.value} value={m.value}>{m.label}</option>
            ))}
          </select>
          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="Enter URL..."
            className="flex-1 px-4 py-2 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500"
          />
          <button
            onClick={handleSend}
            disabled={isLoading || !url.trim()}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white rounded-lg transition-colors"
          >
            {isLoading ? 'Sending...' : 'Send'}
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-gray-400 mb-1">Headers</label>
            <textarea
              value={headers}
              onChange={(e) => setHeaders(e.target.value)}
              placeholder="Content-Type: application/json"
              className="w-full h-24 px-3 py-2 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 resize-none"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1">Body</label>
            <textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Request body..."
              className="w-full h-24 px-3 py-2 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 resize-none"
            />
          </div>
        </div>
      </div>

      {response && (
        <div className="flex-1 p-4 bg-gray-900 overflow-auto">
          <div className="flex items-center gap-2 mb-4">
            <span className={`px-2 py-1 rounded text-sm font-medium ${
              response.status >= 200 && response.status < 300 ? 'bg-green-500/20 text-green-400' :
              response.status >= 300 && response.status < 400 ? 'bg-yellow-500/20 text-yellow-400' :
              'bg-red-500/20 text-red-400'
            }`}>
              {response.status} {response.statusText}
            </span>
            <span className="text-sm text-gray-400">
              Time: {response.responseTime}ms | Size: {response.bodySize} bytes
            </span>
          </div>

          <div className="mb-4">
            <div className="flex items-center gap-2 mb-2">
              <button className="px-3 py-1 text-xs bg-gray-700 hover:bg-gray-600 text-white rounded">Headers</button>
              <button className="px-3 py-1 text-xs bg-gray-700 hover:bg-gray-600 text-white rounded">Body</button>
            </div>
            <pre className="text-sm text-gray-300 whitespace-pre-wrap break-all max-h-64 overflow-auto">
              {response.body}
            </pre>
          </div>
        </div>
      )}
    </div>
  )
}
