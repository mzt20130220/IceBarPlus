import { useState } from 'react'
import { Header } from '@/components/Header'
import { Toolbar } from '@/components/Toolbar'
import { RequestModule } from '@/components/RequestModule'
import { SQLModule } from '@/components/SQLModule'
import { XSSModule } from '@/components/XSSModule'
import { CSRFModule } from '@/components/CSRFModule'
import { ReplayModule } from '@/components/ReplayModule'
import { HeadersModule } from '@/components/HeadersModule'
import { SettingsPanel } from '@/components/SettingsPanel'
import { useConfig } from '@/hooks/useConfig'

function App() {
  const { config } = useConfig()
  const [activeTab, setActiveTab] = useState(config.enabledModules[0] || 'request')
  const [showSettings, setShowSettings] = useState(false)

  const renderModule = () => {
    switch (activeTab) {
      case 'request':
        return <RequestModule />
      case 'sql':
        return <SQLModule />
      case 'xss':
        return <XSSModule />
      case 'csrf':
        return <CSRFModule />
      case 'replay':
        return <ReplayModule />
      case 'headers':
        return <HeadersModule />
      default:
        return <RequestModule />
    }
  }

  return (
    <div className="h-[600px] w-[800px] bg-gray-900 text-white flex flex-col overflow-hidden">
      <Header onSettingsClick={() => setShowSettings(true)} />
      <Toolbar activeTab={activeTab} onTabChange={setActiveTab} />
      <main className="flex-1 overflow-hidden">
        {renderModule()}
      </main>
      {showSettings && <SettingsPanel onClose={() => setShowSettings(false)} />}
    </div>
  )
}

export default App
