import { RequestData } from '@/types/requests'

const requestHistory: RequestData[] = []

export function setupRequestInterceptor() {
  chrome.webRequest.onBeforeRequest.addListener(
    (details) => {
      const requestData: RequestData = {
        id: details.requestId.toString(),
        url: details.url,
        method: details.method,
        timestamp: Date.now(),
        type: details.type,
      }
      requestHistory.push(requestData)
      if (requestHistory.length > 100) {
        requestHistory.shift()
      }
    },
    { urls: ['<all_urls>'] },
    ['requestBody']
  )

  chrome.webRequest.onCompleted.addListener(
    (details) => {
      const request = requestHistory.find(r => r.id === details.requestId.toString())
      if (request) {
        request.status = details.statusCode
        request.responseTime = details.timeStamp - request.timestamp
      }
    },
    { urls: ['<all_urls>'] }
  )
}

export function getRequestHistory(): RequestData[] {
  return requestHistory
}

export function clearRequestHistory(): void {
  requestHistory.length = 0
}
