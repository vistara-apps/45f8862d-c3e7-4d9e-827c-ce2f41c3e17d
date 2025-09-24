'use client'

import { useState } from 'react'
import { MoodType, MOOD_EMOJIS } from '@/lib/types'

interface MoodInputPickerProps {
  onMoodSelect: (mood: MoodType) => void
  selectedMood?: MoodType
}

export default function MoodInputPicker({ onMoodSelect, selectedMood }: MoodInputPickerProps) {
  const [hoveredMood, setHoveredMood] = useState<MoodType | null>(null)

  const moods: MoodType[] = [
    'joyful', 'excited', 'peaceful', 'grateful', 'hopeful', 'content',
    'neutral', 'anxious', 'sad', 'angry', 'frustrated', 'overwhelmed',
    'lonely', 'tired', 'confused'
  ]

  return (
    <div className="space-y-4">
      <div className="text-center">
        <h2 className="text-heading font-semibold text-text mb-2">
          How are you feeling today?
        </h2>
        <p className="text-body text-subtle">
          Select your current mood to generate a personalized journal entry
        </p>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {moods.map((mood) => {
          const moodData = MOOD_EMOJIS[mood]
          const isSelected = selectedMood === mood
          const isHovered = hoveredMood === mood

          return (
            <button
              key={mood}
              onClick={() => onMoodSelect(mood)}
              onMouseEnter={() => setHoveredMood(mood)}
              onMouseLeave={() => setHoveredMood(null)}
              className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                isSelected
                  ? 'border-primary bg-primary/10 shadow-md'
                  : 'border-subtle bg-surface hover:border-primary/50'
              }`}
              style={{
                backgroundColor: isSelected ? moodData.color + '20' : undefined,
                borderColor: isSelected ? moodData.color : undefined,
              }}
            >
              <div className="text-center">
                <div className="text-3xl mb-2">{moodData.emoji}</div>
                <div className={`text-sm font-medium ${
                  isSelected ? 'text-primary' : 'text-text'
                }`}>
                  {moodData.label}
                </div>
              </div>
            </button>
          )
        })}
      </div>

      {selectedMood && (
        <div className="text-center p-4 bg-surface rounded-lg border border-subtle">
          <div className="text-2xl mb-2">{MOOD_EMOJIS[selectedMood].emoji}</div>
          <p className="text-body text-text">
            You selected: <span className="font-semibold">{MOOD_EMOJIS[selectedMood].label}</span>
          </p>
          <p className="text-caption text-subtle mt-1">
            Ready to generate your journal entry?
          </p>
        </div>
      )}
    </div>
  )
}

