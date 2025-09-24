'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { MOOD_OPTIONS } from '@/lib/constants'
import { MoodType } from '@/types'

interface MoodInputPickerProps {
  onMoodSelect: (mood: MoodType) => void
  selectedMood?: MoodType
}

export function MoodInputPicker({ onMoodSelect, selectedMood }: MoodInputPickerProps) {
  const [hoveredMood, setHoveredMood] = useState<MoodType | null>(null)

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-xl font-semibold mb-2">How are you feeling today?</h2>
        <p className="text-subtle">Select your current mood to generate a unique journal entry</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {MOOD_OPTIONS.map((mood) => (
          <motion.button
            key={mood.value}
            className={`
              relative p-6 rounded-lg border-2 transition-all duration-200
              ${selectedMood === mood.value
                ? 'border-primary bg-primary/10 shadow-lg'
                : 'border-subtle hover:border-primary/50 bg-surface'
              }
            `}
            onClick={() => onMoodSelect(mood.value)}
            onMouseEnter={() => setHoveredMood(mood.value)}
            onMouseLeave={() => setHoveredMood(null)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="text-center space-y-2">
              <div className={`text-4xl ${selectedMood === mood.value ? 'animate-bounce' : ''}`}>
                {mood.emoji}
              </div>
              <div className="text-sm font-medium">{mood.label}</div>
            </div>

            {hoveredMood === mood.value && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute -top-2 -right-2 w-4 h-4 bg-accent rounded-full"
              />
            )}
          </motion.button>
        ))}
      </div>

      {selectedMood && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <p className="text-lg">
            You selected: <span className="font-semibold text-primary">
              {MOOD_OPTIONS.find(m => m.value === selectedMood)?.label}
            </span>
          </p>
        </motion.div>
      )}
    </div>
  )
}

