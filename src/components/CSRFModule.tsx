import { useState, useEffect } from 'react'
import { analyzeCSRF } from '@/utils/security'

export function CSRFModule() {
  const [tokens, setTokens] = useState<string[]>([])
  const [result, setResult] = useState<ReturnType<typeof analyzeCSRF> | null>(null)

  useEffect(() => {
    const extractTokens = () => {
      const metaTags = document.querySelectorAll('meta[name*="csrf"], meta[name*="token"]')
      const foundTokens: string[] = []
      
      metaTags.forEach(tag => {
        const content = tag.getAttribute('content')
        if (content) foundTokens.push(content)
      })

      const forms = document.querySelectorAll('form')
      forms.forEach(form => {
        const inputs = form.querySelectorAll('input[type="hidden"]')
        inputs.forEach(input => {
          const name = input.getAttribute('name')
          if (name && (name.toLowerCase().includes('csrf') || name.toLowerCase().includes('token'))) {
            const value = input.getAttribute('value')
            if (value) foundTokens.push(value)
          }
        })
      })

      setTokens(foundTokens)
      setResult(analyzeCSRF(foundTokens, {}))
    }

    extractTokens()
  }, [])

  return (
    <div className="h-full flex flex-col p-4">
      <div className="mb-4">
        <button
          onClick={() => window.location.reload()}
          className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors"
        >
          Refresh Tokens
        </button>
      </div>

      <div className="flex-1 overflow-auto">
        {tokens.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-gray-500">
            <div className="text-4xl mb-2">🔓</div>
            <p>No CSRF tokens found on this page</p>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="p-3 bg-blue-900/30 border border-blue-700 rounded-lg">
              <h3 className="text-sm font-medium text-blue-400 mb-2">Found Tokens</h3>
              <div className="space-y-2">
                {tokens.map((token, index) => (
                  <div key={index} className="text-sm">
                    <code className="text-gray-300 break-all">{token}</code>
                  </div>
                ))}
              </div>
            </div>

            {result && (
              <div className="p-3 bg-gray-800 rounded-lg">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-400">Token Found:</span>
                    <span className={`ml-2 ${result.tokenFound ? 'text-green-400' : 'text-red-400'}`}>
                      {result.tokenFound ? 'Yes' : 'No'}
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-400">Secure:</span>
                    <span className={`ml-2 ${result.isSecure ? 'text-green-400' : 'text-yellow-400'}`}>
                      {result.isSecure ? 'Yes' : 'No'}
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-400">Location:</span>
                    <span className="ml-2 text-gray-300">{result.tokenLocation}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
