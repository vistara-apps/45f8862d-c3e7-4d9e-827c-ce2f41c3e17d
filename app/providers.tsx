'use client'

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { WagmiProvider } from 'wagmi'
import { base } from 'wagmi/chains'
import { OnchainKitProvider } from '@coinbase/onchainkit'
import { getDefaultConfig } from '@coinbase/onchainkit/wagmi'

const config = getDefaultConfig({
  appName: 'MoodCanvas NFT',
  appDescription: 'Journal your moods, mint your memories as NFTs',
  appUrl: 'https://moodcanvas-nft.vercel.app',
  appIcon: 'https://moodcanvas-nft.vercel.app/icon.png',
  chains: [base],
})

const queryClient = new QueryClient()

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <OnchainKitProvider
          apiKey={process.env.NEXT_PUBLIC_ONCHAINKIT_API_KEY || 'demo-key'}
          chain={base}
        >
          {children}
        </OnchainKitProvider>
      </QueryClientProvider>
    </WagmiProvider>
  )
}
