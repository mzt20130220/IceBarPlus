import { useState } from 'react'
import { MODULES } from '@/types/config'
import { useConfig } from '@/hooks/useConfig'

interface ToolbarProps {
  activeTab: string
  onTabChange: (tab: string) => void
}

export function Toolbar({ activeTab, onTabChange }: ToolbarProps) {
  const { config } = useConfig()
  const [isExpanded, setIsExpanded] = useState(false)

  const enabledModules = MODULES.filter(m => config.enabledModules.includes(m.id))

  return (
    <div 
      className={`flex items-center bg-gray-800 dark:bg-gray-900 border-b border-gray-700 transition-all duration-300 ${
        config.displayMode === 'floating' ? 'rounded-lg shadow-xl' : ''
      }`}
    >
      <button
        className="p-2 hover:bg-gray-700 rounded-l-lg"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <svg className="w-5 h-5 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h7" />
        </svg>
      </button>

      <div className={`flex-1 flex overflow-hidden transition-all duration-300 ${
        isExpanded ? '' : 'overflow-x-auto'
      }`}>
        {enabledModules.map((module) => (
          <button
            key={module.id}
            onClick={() => onTabChange(module.id)}
            className={`px-4 py-3 text-sm font-medium transition-all duration-200 whitespace-nowrap ${
              activeTab === module.id
                ? 'bg-blue-600 text-white'
                : 'text-gray-300 hover:bg-gray-700 hover:text-white'
            }`}
          >
            <span className="mr-2">{module.icon}</span>
            {module.name}
          </button>
        ))}
      </div>

      <div className="flex items-center">
        <button
          className="p-2 hover:bg-gray-700 rounded-r-lg"
          title="Settings"
        >
          <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </button>
      </div>
    </div>
  )
}
