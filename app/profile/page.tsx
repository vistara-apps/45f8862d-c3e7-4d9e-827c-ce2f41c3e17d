'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function ProfilePage() {
  const [isConnected, setIsConnected] = useState(false)
  const [walletAddress, setWalletAddress] = useState('')

  const connectWallet = () => {
    // Mock wallet connection
    setWalletAddress('0x742d35Cc6634C0532925a3b844Bc454e4438f44e')
    setIsConnected(true)
  }

  const disconnectWallet = () => {
    setWalletAddress('')
    setIsConnected(false)
  }

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="bg-surface border-b border-subtle">
        <div className="max-w-lg mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
                <span className="text-surface font-bold text-sm">MC</span>
              </div>
              <span className="font-semibold text-text">MoodCanvas</span>
            </Link>
            <div className="text-xs text-subtle">Profile</div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <div className="max-w-lg mx-auto px-4 py-6">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-text mb-2">Profile</h1>
            <p className="text-subtle">Manage your wallet and account</p>
          </div>

          {/* Wallet Connection */}
          <div className="card mb-6">
            <h3 className="font-semibold text-text mb-4">Wallet Connection</h3>

            {!isConnected ? (
              <button
                onClick={connectWallet}
                className="btn-primary w-full"
              >
                Connect Base Wallet
              </button>
            ) : (
              <div className="space-y-4">
                <div className="p-3 bg-success/10 border border-success/20 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-success rounded-full"></div>
                    <span className="text-sm font-medium text-success">Connected</span>
                  </div>
                  <p className="text-xs text-success/80 mt-1 font-mono">
                    {walletAddress.slice(0, 6)}...{walletAddress.slice(-4)}
                  </p>
                </div>

                <button
                  onClick={disconnectWallet}
                  className="btn-secondary w-full"
                >
                  Disconnect Wallet
                </button>
              </div>
            )}
          </div>

          {/* Stats */}
          {isConnected && (
            <div className="card">
              <h3 className="font-semibold text-text mb-4">Your Stats</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">0</div>
                  <div className="text-sm text-subtle">Journal Entries</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-accent">0</div>
                  <div className="text-sm text-subtle">Minted NFTs</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Bottom Navigation */}
      <nav className="bg-surface border-t border-subtle fixed bottom-0 left-0 right-0">
        <div className="max-w-lg mx-auto px-4 py-2">
          <div className="flex items-center justify-around">
            <Link href="/" className="flex flex-col items-center space-y-1 p-2 rounded-lg hover:bg-bg transition-colors">
              <span className="text-lg">🏠</span>
              <span className="text-xs text-subtle">Home</span>
            </Link>

            <Link href="/journal" className="flex flex-col items-center space-y-1 p-2 rounded-lg hover:bg-bg transition-colors">
              <span className="text-lg">📝</span>
              <span className="text-xs text-subtle">Journal</span>
            </Link>

            <Link href="/gallery" className="flex flex-col items-center space-y-1 p-2 rounded-lg hover:bg-bg transition-colors">
              <span className="text-lg">🎨</span>
              <span className="text-xs text-subtle">Gallery</span>
            </Link>

            <Link href="/profile" className="flex flex-col items-center space-y-1 p-2 rounded-lg bg-primary/10 transition-colors">
              <span className="text-lg">👤</span>
              <span className="text-xs text-primary">Profile</span>
            </Link>
          </div>
        </div>
      </nav>

      <div className="h-20" />
    </div>
  )
}

