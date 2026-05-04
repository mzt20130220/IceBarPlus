import { setupMessageListener } from '@/background/messageHandler'
import { setupCommandListener } from '@/background/commandHandler'
import { setupRequestInterceptor } from '@/background/requestInterceptor'

chrome.runtime.onInstalled.addListener(() => {
  console.log('IceBarPlus installed successfully')
})

setupMessageListener()
setupCommandListener()
setupRequestInterceptor()
