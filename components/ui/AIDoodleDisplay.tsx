'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Loader2, RefreshCw, Download } from 'lucide-react'

interface AIDoodleDisplayProps {
  imageUrl?: string
  isLoading?: boolean
  onRegenerate?: () => void
  mood?: string
  error?: string
}

export default function AIDoodleDisplay({
  imageUrl,
  isLoading = false,
  onRegenerate,
  mood,
  error
}: AIDoodleDisplayProps) {
  const [imageLoaded, setImageLoaded] = useState(false)

  const handleDownload = async () => {
    if (!imageUrl) return

    try {
      const response = await fetch(imageUrl)
      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `moodcanvas-${mood}-${Date.now()}.png`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      window.URL.revokeObjectURL(url)
    } catch (error) {
      console.error('Error downloading image:', error)
    }
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-center">
        <div className="text-red-600 mb-2">⚠️</div>
        <p className="text-red-800 text-sm">{error}</p>
        {onRegenerate && (
          <button
            onClick={onRegenerate}
            className="mt-3 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm"
          >
            Try Again
          </button>
        )}
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="text-center">
        <h3 className="text-heading font-semibold text-text mb-2">
          Your AI-Generated Doodle
        </h3>
        {mood && (
          <p className="text-caption text-subtle">
            Inspired by your {mood} mood
          </p>
        )}
      </div>

      <div className="relative aspect-square bg-surface rounded-lg border border-subtle overflow-hidden">
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-surface/80">
            <div className="text-center">
              <Loader2 className="w-8 h-8 animate-spin text-primary mx-auto mb-2" />
              <p className="text-sm text-subtle">Generating your doodle...</p>
            </div>
          </div>
        )}

        {imageUrl && !isLoading && (
          <>
            <Image
              src={imageUrl}
              alt={`AI-generated doodle for ${mood} mood`}
              fill
              className={`object-cover transition-opacity duration-300 ${
                imageLoaded ? 'opacity-100' : 'opacity-0'
              }`}
              onLoad={() => setImageLoaded(true)}
            />
            {!imageLoaded && (
              <div className="absolute inset-0 flex items-center justify-center">
                <Loader2 className="w-6 h-6 animate-spin text-primary" />
              </div>
            )}
          </>
        )}

        {!imageUrl && !isLoading && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-subtle">
              <div className="text-4xl mb-2">🎨</div>
              <p className="text-sm">Your doodle will appear here</p>
            </div>
          </div>
        )}
      </div>

      {imageUrl && !isLoading && (
        <div className="flex justify-center space-x-3">
          {onRegenerate && (
            <button
              onClick={onRegenerate}
              className="flex items-center px-4 py-2 bg-surface border border-subtle rounded-lg hover:bg-bg transition-colors text-sm"
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Regenerate
            </button>
          )}
          <button
            onClick={handleDownload}
            className="flex items-center px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors text-sm"
          >
            <Download className="w-4 h-4 mr-2" />
            Download
          </button>
        </div>
      )}
    </div>
  )
}

