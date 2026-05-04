import { useState } from 'react'
import { detectSQLInjection } from '@/utils/security'

export function SQLModule() {
  const [url, setUrl] = useState('')
  const [testResults, setTestResults] = useState<ReturnType<typeof detectSQLInjection>>([])
  const [isTesting, setIsTesting] = useState(false)

  const handleTest = async () => {
    if (!url.trim()) return

    setIsTesting(true)
    
    try {
      const payloads = [
        `${url}?id=1' OR '1'='1`,
        `${url}?id=1' OR 1=1--`,
        `${url}?id=1' UNION SELECT NULL,NULL--`,
      ]

      const results: ReturnType<typeof detectSQLInjection> = []

      for (const payload of payloads) {
        const response = await fetch(payload, { mode: 'no-cors' })
        const text = response.type === 'opaque' ? '' : await response.text()
        const detected = detectSQLInjection(text)
        results.push(...detected)
      }

      setTestResults(results)
    } catch {
      setTestResults([])
    } finally {
      setIsTesting(false)
    }
  }

  return (
    <div className="h-full flex flex-col p-4">
      <div className="flex items-center gap-2 mb-4">
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="Enter URL with parameter..."
          className="flex-1 px-4 py-2 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500"
        />
        <button
          onClick={handleTest}
          disabled={isTesting || !url.trim()}
          className="px-4 py-2 bg-red-600 hover:bg-red-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white rounded-lg transition-colors"
        >
          {isTesting ? 'Testing...' : 'Test SQLi'}
        </button>
      </div>

      <div className="flex-1 overflow-auto">
        {testResults.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-gray-500">
            <div className="text-4xl mb-2">🔍</div>
            <p>No SQL injection vulnerabilities detected</p>
          </div>
        ) : (
          <div className="space-y-3">
            {testResults.map((result, index) => (
              <div key={index} className="p-3 bg-red-900/30 border border-red-700 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-red-400 font-medium">Vulnerable</span>
                  <span className="text-xs text-gray-400">Confidence: {(result.confidence * 100).toFixed(0)}%</span>
                </div>
                <div className="text-sm">
                  <div className="text-gray-400">Payload: <code className="text-red-300">{result.payload}</code></div>
                  <div className="text-gray-400 mt-1">Pattern: <code className="text-red-300">{result.pattern}</code></div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
