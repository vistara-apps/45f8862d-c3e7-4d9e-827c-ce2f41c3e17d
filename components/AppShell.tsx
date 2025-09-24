'use client'

import { ReactNode } from 'react'
import { Wallet } from '@coinbase/onchainkit/wallet'

interface AppShellProps {
  children: ReactNode
}

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="min-h-screen bg-bg">
      <header className="border-b border-subtle bg-surface">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <h1 className="text-2xl font-bold text-primary">MoodCanvas NFT</h1>
              <span className="text-sm text-subtle">Journal your moods, mint your memories</span>
            </div>
            <Wallet />
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {children}
      </main>

      <footer className="border-t border-subtle bg-surface mt-16">
        <div className="container mx-auto px-4 py-6">
          <div className="text-center text-sm text-subtle">
            <p>Built on Base • Powered by AI • Mint your emotions as NFTs</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

