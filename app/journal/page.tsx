'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function JournalPage() {
  const [selectedMood, setSelectedMood] = useState('')
  const [generatedText, setGeneratedText] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)

  const moods = [
    { id: 'joyful', emoji: '😊', label: 'Joyful' },
    { id: 'sad', emoji: '😢', label: 'Sad' },
    { id: 'anxious', emoji: '😰', label: 'Anxious' },
    { id: 'peaceful', emoji: '😌', label: 'Peaceful' },
    { id: 'excited', emoji: '🤩', label: 'Excited' },
    { id: 'angry', emoji: '😠', label: 'Angry' },
  ]

  const handleMoodSelect = async (moodId: string) => {
    setSelectedMood(moodId)
    setIsGenerating(true)

    try {
      const response = await fetch('/api/generate-text', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mood: moodId }),
      })

      const data = await response.json()
      if (data.success) {
        setGeneratedText(data.text)
      }
    } catch (error) {
      console.error('Error generating text:', error)
    } finally {
      setIsGenerating(false)
    }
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
            <div className="text-xs text-subtle">Journal</div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <div className="max-w-lg mx-auto px-4 py-6">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-text mb-2">Create Journal Entry</h1>
            <p className="text-subtle">Express your mood and let AI create something special</p>
          </div>

          {!selectedMood ? (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-text">How are you feeling today?</h3>
              <div className="grid grid-cols-2 gap-3">
                {moods.map((mood) => (
                  <button
                    key={mood.id}
                    onClick={() => handleMoodSelect(mood.id)}
                    className="p-4 rounded-lg border-2 border-subtle hover:border-primary transition-colors"
                  >
                    <div className="text-3xl mb-2">{mood.emoji}</div>
                    <div className="text-sm font-medium">{mood.label}</div>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Selected Mood */}
              <div className="card">
                <div className="flex items-center space-x-3">
                  <span className="text-3xl">
                    {moods.find(m => m.id === selectedMood)?.emoji}
                  </span>
                  <div>
                    <h3 className="font-semibold text-text capitalize">
                      Feeling {selectedMood}
                    </h3>
                    <p className="text-sm text-subtle">Your mood for today</p>
                  </div>
                </div>
              </div>

              {/* Generated Text */}
              <div className="card">
                <h3 className="font-semibold text-text mb-3">Your Journal Entry</h3>
                {isGenerating ? (
                  <div className="flex items-center space-x-2 text-subtle">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary"></div>
                    <span>Writing your thoughts...</span>
                  </div>
                ) : generatedText ? (
                  <p className="text-text leading-relaxed">{generatedText}</p>
                ) : (
                  <p className="text-subtle">Generating your journal entry...</p>
                )}
              </div>

              {/* Actions */}
              {generatedText && (
                <div className="space-y-4">
                  <button className="w-full bg-accent text-surface py-3 px-6 rounded-lg font-semibold hover:bg-accent/90 transition-colors">
                    🪙 Mint as NFT (Coming Soon)
                  </button>

                  <div className="flex space-x-3">
                    <button
                      onClick={() => {
                        setSelectedMood('')
                        setGeneratedText('')
                      }}
                      className="btn-secondary flex-1"
                    >
                      Start Over
                    </button>
                    <button
                      onClick={() => setSelectedMood('')}
                      className="btn-secondary flex-1"
                    >
                      Change Mood
                    </button>
                  </div>
                </div>
              )}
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

            <Link href="/journal" className="flex flex-col items-center space-y-1 p-2 rounded-lg bg-primary/10 transition-colors">
              <span className="text-lg">📝</span>
              <span className="text-xs text-primary">Journal</span>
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

      <div className="h-20" />
    </div>
  )
}

