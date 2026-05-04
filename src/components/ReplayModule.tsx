import { useState } from 'react'
import { useRequestHistory } from '@/hooks/useRequestHistory'
import { sendHttpRequest } from '@/utils/request'
import { RequestData, ResponseData } from '@/types/requests'

export function ReplayModule() {
  const { history } = useRequestHistory()
  const [selectedRequest, setSelectedRequest] = useState<RequestData | null>(null)
  const [response, setResponse] = useState<ResponseData | null>(null)
  const [isReplaying, setIsReplaying] = useState(false)

  const handleReplay = async () => {
    if (!selectedRequest) return
    
    setIsReplaying(true)
    
    const responseData = await sendHttpRequest(selectedRequest)
    setResponse(responseData)
    setIsReplaying(false)
  }

  const handleModifyAndReplay = async () => {
    if (!selectedRequest) return
    
    const modifiedRequest: RequestData = {
      ...selectedRequest,
      id: Date.now().toString(),
      timestamp: Date.now(),
    }
    
    setIsReplaying(true)
    const responseData = await sendHttpRequest(modifiedRequest)
    setResponse(responseData)
    setIsReplaying(false)
  }

  return (
    <div className="h-full flex flex-col">
      <div className="p-4 border-b border-gray-700">
        <h3 className="text-sm font-medium text-gray-300 mb-2">Request History</h3>
        <div className="h-32 overflow-auto space-y-2">
          {history.length === 0 ? (
            <div className="text-gray-500 text-sm">No requests recorded</div>
          ) : (
            history.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setSelectedRequest(item)
                  setResponse(item.response || null)
                }}
                className={`w-full p-2 text-left rounded-lg text-sm transition-colors ${
                  selectedRequest?.id === item.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="font-medium">{item.method}</span>
                  <span className="truncate flex-1">{item.url}</span>
                </div>
                {item.response && (
                  <div className={`text-xs mt-1 ${
                    item.response.status >= 200 && item.response.status < 300 ? 'text-green-400' :
                    item.response.status >= 300 && item.response.status < 400 ? 'text-yellow-400' :
                    'text-red-400'
                  }`}>
                    {item.response.status} | {item.response.responseTime}ms
                  </div>
                )}
              </button>
            ))
          )}
        </div>
      </div>

      {selectedRequest && (
        <div className="flex-1 p-4 overflow-auto">
          <div className="flex gap-2 mb-4">
            <button
              onClick={handleReplay}
              disabled={isReplaying}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white rounded-lg transition-colors"
            >
              {isReplaying ? 'Replaying...' : 'Replay'}
            </button>
            <button
              onClick={handleModifyAndReplay}
              disabled={isReplaying}
              className="px-4 py-2 bg-purple-600 hover:bg-purple-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white rounded-lg transition-colors"
            >
              Modify & Replay
            </button>
          </div>

          {response && (
            <div className="space-y-4">
              <div className="flex items-center gap-2">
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

              <pre className="text-sm text-gray-300 whitespace-pre-wrap break-all max-h-48 overflow-auto bg-gray-900 p-3 rounded-lg">
                {response.body}
              </pre>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
