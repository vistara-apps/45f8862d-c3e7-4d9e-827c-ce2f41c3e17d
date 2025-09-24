import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="bg-surface border-b border-subtle">
        <div className="max-w-lg mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
                <span className="text-surface font-bold text-sm">MC</span>
              </div>
              <span className="font-semibold text-text">MoodCanvas</span>
            </div>
            <div className="text-xs text-subtle">NFT</div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <div className="max-w-lg mx-auto px-4 py-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-text mb-2">MoodCanvas NFT</h1>
            <p className="text-lg text-subtle">Journal your moods, mint your memories as NFTs</p>
          </div>

          <div className="space-y-4">
            <Link href="/journal" className="btn-primary w-full block text-center">
              Start Journaling
            </Link>

            <Link href="/gallery" className="btn-secondary w-full block text-center">
              View My NFTs
            </Link>

            <Link href="/insights" className="btn-secondary w-full block text-center">
              Mood Insights
            </Link>
          </div>

          <div className="mt-12 text-center">
            <p className="text-sm text-subtle">
              Connect your Base Wallet to begin creating and collecting unique mood-based NFTs
            </p>
          </div>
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

            <Link href="/profile" className="flex flex-col items-center space-y-1 p-2 rounded-lg hover:bg-bg transition-colors">
              <span className="text-lg">👤</span>
              <span className="text-xs text-subtle">Profile</span>
            </Link>
          </div>
        </div>
      </nav>

      {/* Bottom padding to account for fixed nav */}
      <div className="h-20" />
    </div>
  )
}

