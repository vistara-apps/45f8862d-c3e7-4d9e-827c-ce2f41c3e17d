'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Share2, MessageCircle, Heart } from 'lucide-react'
import { JournalEntry } from '@/types'

interface SocialShareFrameProps {
  entry: JournalEntry
  onShare?: () => void
}

export function SocialShareFrame({ entry, onShare }: SocialShareFrameProps) {
  const [likes, setLikes] = useState(0)
  const [hasLiked, setHasLiked] = useState(false)

  const handleLike = () => {
    setLikes(prev => hasLiked ? prev - 1 : prev + 1)
    setHasLiked(!hasLiked)
  }

  const handleShare = () => {
    // In a real implementation, this would open Farcaster share dialog
    const shareText = `Just minted my mood as an NFT! "${entry.generatedText}" #MoodCanvas #NFT`
    const shareUrl = `${window.location.origin}/entry/${entry.entryId}`

    if (navigator.share) {
      navigator.share({
        title: 'MoodCanvas NFT',
        text: shareText,
        url: shareUrl,
      })
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(`${shareText} ${shareUrl}`)
      alert('Link copied to clipboard!')
    }

    onShare?.()
  }

  return (
    <motion.div
      className="card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">Share on Farcaster</h3>
          <div className="flex items-center space-x-4 text-sm text-subtle">
            <button
              onClick={handleLike}
              className={`flex items-center space-x-1 transition-colors ${
                hasLiked ? 'text-red-500' : 'hover:text-red-500'
              }`}
            >
              <Heart className={`w-4 h-4 ${hasLiked ? 'fill-current' : ''}`} />
              <span>{likes}</span>
            </button>
            <div className="flex items-center space-x-1">
              <MessageCircle className="w-4 h-4" />
              <span>0</span>
            </div>
          </div>
        </div>

        <div className="bg-bg rounded-lg p-4 space-y-3">
          <div className="flex items-start space-x-3">
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-semibold">
              M
            </div>
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-1">
                <span className="font-semibold">MoodCanvas</span>
                <span className="text-xs text-subtle">
                  {new Date(entry.timestamp).toLocaleDateString()}
                </span>
              </div>
              <p className="text-sm mb-2">{entry.generatedText}</p>
              {entry.generatedDoodleUrl && (
                <div className="relative w-full h-32 bg-subtle rounded-lg overflow-hidden">
                  <img
                    src={entry.generatedDoodleUrl}
                    alt="Mood doodle"
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="flex space-x-3">
          <motion.button
            className="btn btn-primary flex-1"
            onClick={handleShare}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Share2 className="w-4 h-4 mr-2" />
            Share to Farcaster
          </motion.button>

          <motion.button
            className="btn btn-secondary"
            onClick={handleLike}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Heart className={`w-4 h-4 ${hasLiked ? 'fill-current text-red-500' : ''}`} />
          </motion.button>
        </div>

        <div className="text-xs text-subtle text-center">
          Share your mood journey with the Farcaster community
        </div>
      </div>
    </motion.div>
  )
}

