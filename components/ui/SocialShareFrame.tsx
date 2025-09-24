'use client'

import { useState } from 'react'
import { Share2, MessageCircle, Heart, Eye } from 'lucide-react'

interface SocialShareFrameProps {
  entryId: string
  mood: string
  imageUrl?: string
  onShare?: () => void
  onLike?: () => void
  onView?: () => void
  likes?: number
  views?: number
}

export default function SocialShareFrame({
  entryId,
  mood,
  imageUrl,
  onShare,
  onLike,
  onView,
  likes = 0,
  views = 0
}: SocialShareFrameProps) {
  const [hasLiked, setHasLiked] = useState(false)
  const [currentLikes, setCurrentLikes] = useState(likes)
  const [currentViews, setCurrentViews] = useState(views)

  const handleLike = () => {
    if (hasLiked) return

    setHasLiked(true)
    setCurrentLikes(prev => prev + 1)
    onLike?.()
  }

  const handleView = () => {
    setCurrentViews(prev => prev + 1)
    onView?.()
  }

  const shareUrl = `${window.location.origin}/frame/${entryId}`

  return (
    <div className="bg-surface rounded-lg border border-subtle p-4 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-heading font-semibold text-text">Share on Farcaster</h3>
        <Share2 className="w-5 h-5 text-subtle" />
      </div>

      {imageUrl && (
        <div className="relative aspect-square rounded-lg overflow-hidden bg-bg">
          <img
            src={imageUrl}
            alt={`MoodCanvas ${mood} entry`}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      <div className="text-center">
        <p className="text-body text-text mb-2">
          Share your {mood} mood journal entry with the Farcaster community!
        </p>
        <p className="text-caption text-subtle">
          Let others discover and appreciate your emotional journey
        </p>
      </div>

      <div className="flex justify-center space-x-4">
        <button
          onClick={handleLike}
          disabled={hasLiked}
          className={`flex items-center space-x-1 px-3 py-2 rounded-lg transition-colors ${
            hasLiked
              ? 'bg-red-100 text-red-600'
              : 'bg-surface border border-subtle text-text hover:bg-red-50 hover:text-red-600'
          }`}
        >
          <Heart className={`w-4 h-4 ${hasLiked ? 'fill-current' : ''}`} />
          <span className="text-sm">{currentLikes}</span>
        </button>

        <button
          onClick={handleView}
          className="flex items-center space-x-1 px-3 py-2 rounded-lg bg-surface border border-subtle text-text hover:bg-blue-50 hover:text-blue-600 transition-colors"
        >
          <Eye className="w-4 h-4" />
          <span className="text-sm">{currentViews}</span>
        </button>
      </div>

      <button
        onClick={onShare}
        className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
      >
        <MessageCircle className="w-5 h-5" />
        <span>Share on Farcaster</span>
      </button>

      <div className="text-center">
        <p className="text-caption text-subtle">
          Frame URL: <code className="text-xs bg-bg px-1 py-0.5 rounded">{shareUrl}</code>
        </p>
      </div>
    </div>
  )
}

