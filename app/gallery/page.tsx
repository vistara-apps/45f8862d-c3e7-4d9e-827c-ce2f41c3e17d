import Link from 'next/link'

export default function GalleryPage() {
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
            <div className="text-xs text-subtle">Gallery</div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <div className="max-w-lg mx-auto px-4 py-6">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-text mb-2">My NFT Gallery</h1>
            <p className="text-subtle">Your minted mood memories</p>
          </div>

          <div className="text-center py-12">
            <div className="text-6xl mb-4">🖼️</div>
            <h3 className="text-lg font-semibold text-text mb-2">No NFTs Yet</h3>
            <p className="text-subtle mb-6">
              Create your first journal entry and mint it as an NFT to see it here.
            </p>
            <Link href="/journal" className="btn-primary">
              Create Journal Entry
            </Link>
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

            <Link href="/gallery" className="flex flex-col items-center space-y-1 p-2 rounded-lg bg-primary/10 transition-colors">
              <span className="text-lg">🎨</span>
              <span className="text-xs text-primary">Gallery</span>
            </Link>

            <Link href="/profile" className="flex flex-col items-center space-y-1 p-2 rounded-lg hover:bg-bg transition-colors">
              <span className="text-lg">👤</span>
              <span className="text-xs text-subtle">Profile</span>
            </Link>
          </div>
        </div>
      </nav>

      <div className="h-20" />
    </div>
  )
}

