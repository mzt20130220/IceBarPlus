import { useState } from 'react'
import { testXSS } from '@/utils/security'

export function XSSModule() {
  const [payload, setPayload] = useState('')
  const [context, setContext] = useState('input')
  const [result, setResult] = useState<ReturnType<typeof testXSS> | null>(null)

  const handleTest = () => {
    if (!payload.trim()) return
    const testResult = testXSS(payload, context)
    setResult(testResult)
  }

  const presetPayloads = [
    '<script>alert(1)</script>',
    '<img src=x onerror=alert(1)>',
    '<svg/onload=alert(1)>',
    '\"><script>alert(1)</script>',
  ]

  return (
    <div className="h-full flex flex-col p-4">
      <div className="space-y-4 mb-4">
        <div>
          <label className="block text-sm text-gray-400 mb-1">Payload</label>
          <textarea
            value={payload}
            onChange={(e) => setPayload(e.target.value)}
            placeholder="Enter XSS payload..."
            className="w-full h-20 px-3 py-2 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 resize-none"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {presetPayloads.map((p, i) => (
            <button
              key={i}
              onClick={() => setPayload(p)}
              className="px-3 py-1 text-xs bg-gray-700 hover:bg-gray-600 text-gray-300 rounded transition-colors"
            >
              Preset {i + 1}
            </button>
          ))}
        </div>

        <div>
          <label className="block text-sm text-gray-400 mb-1">Context</label>
          <select
            value={context}
            onChange={(e) => setContext(e.target.value)}
            className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-blue-500"
          >
            <option value="input">Input field</option>
            <option value="url">URL parameter</option>
            <option value="html">HTML context</option>
            <option value="attribute">Attribute value</option>
          </select>
        </div>

        <button
          onClick={handleTest}
          disabled={!payload.trim()}
          className="w-full px-4 py-2 bg-yellow-600 hover:bg-yellow-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white rounded-lg transition-colors"
        >
          Test XSS
        </button>
      </div>

      {result && (
        <div className="flex-1 p-4 rounded-lg overflow-auto"
          style={{ backgroundColor: result.vulnerable ? 'rgba(239, 68, 68, 0.1)' : 'rgba(34, 197, 94, 0.1)' }}
        >
          <div className="flex items-center gap-2 mb-3">
            <span className={`px-2 py-1 rounded text-sm font-medium ${
              result.vulnerable ? 'bg-red-500/20 text-red-400' : 'bg-green-500/20 text-green-400'
            }`}>
              {result.vulnerable ? 'VULNERABLE' : 'SAFE'}
            </span>
            <span className="text-sm text-gray-400">
              Confidence: {(result.confidence * 100).toFixed(0)}%
            </span>
          </div>
          <div className="text-sm space-y-2">
            <div>
              <span className="text-gray-400">Payload:</span>
              <code className="ml-2 text-gray-300 break-all">{result.payload}</code>
            </div>
            <div>
              <span className="text-gray-400">Context:</span>
              <span className="ml-2 text-gray-300">{result.context}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
