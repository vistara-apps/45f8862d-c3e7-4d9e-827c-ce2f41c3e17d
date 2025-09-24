'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { Loader2, RefreshCw } from 'lucide-react'

interface AIDoodleDisplayProps {
  imageUrl?: string
  text?: string
  isLoading?: boolean
  onRegenerate?: () => void
}

export function AIDoodleDisplay({ imageUrl, text, isLoading, onRegenerate }: AIDoodleDisplayProps) {
  const [imageLoaded, setImageLoaded] = useState(false)

  if (isLoading) {
    return (
      <div className="card">
        <div className="text-center space-y-4">
          <Loader2 className="w-8 h-8 animate-spin mx-auto text-primary" />
          <p className="text-subtle">Generating your mood doodle...</p>
        </div>
      </div>
    )
  }

  if (!imageUrl) {
    return (
      <div className="card">
        <div className="text-center space-y-4">
          <div className="w-32 h-32 mx-auto bg-subtle rounded-lg flex items-center justify-center">
            <span className="text-4xl">🎨</span>
          </div>
          <p className="text-subtle">Your AI-generated doodle will appear here</p>
        </div>
      </div>
    )
  }

  return (
    <motion.div
      className="card"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">Your Mood Doodle</h3>
          {onRegenerate && (
            <button
              onClick={onRegenerate}
              className="btn btn-secondary text-sm"
              disabled={isLoading}
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Regenerate
            </button>
          )}
        </div>

        <div className="relative aspect-square max-w-md mx-auto">
          {!imageLoaded && (
            <div className="absolute inset-0 bg-subtle rounded-lg flex items-center justify-center">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
          )}
          <Image
            src={imageUrl}
            alt="AI-generated mood doodle"
            fill
            className="object-cover rounded-lg"
            onLoad={() => setImageLoaded(true)}
          />
        </div>

        {text && (
          <div className="bg-bg rounded-lg p-4">
            <p className="text-sm italic text-subtle leading-relaxed">{text}</p>
          </div>
        )}
      </div>
    </motion.div>
  )
}

