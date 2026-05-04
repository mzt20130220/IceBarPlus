import { useState, useCallback } from 'react'
import { RequestData, ResponseData } from '@/types/requests'

export function useRequestHistory() {
  const [history, setHistory] = useState<(RequestData & { response?: ResponseData })[]>([])

  const addRequest = useCallback((request: RequestData, response?: ResponseData) => {
    setHistory(prev => [{ ...request, response }, ...prev].slice(0, 100))
  }, [])

  const removeRequest = useCallback((id: string) => {
    setHistory(prev => prev.filter(item => item.id !== id))
  }, [])

  const clearHistory = useCallback(() => {
    setHistory([])
  }, [])

  const getRequestById = useCallback((id: string) => {
    return history.find(item => item.id === id)
  }, [history])

  return { history, addRequest, removeRequest, clearHistory, getRequestById }
}
