import { useContext } from 'react'
import DemoWalletContext from './demoWalletContext.js'

export default function useDemoWallet() {
  const context = useContext(DemoWalletContext)
  if (!context) {
    throw new Error('useDemoWallet must be used within a DemoWalletProvider.')
  }
  return context
}
