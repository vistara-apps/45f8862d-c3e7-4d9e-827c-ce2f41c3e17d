'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAccount } from 'wagmi'
import { AppShell } from './AppShell'
import { MoodInputPicker } from './MoodInputPicker'
import { AIDoodleDisplay } from './AIDoodleDisplay'
import { NFTMintButton } from './NFTMintButton'
import { SocialShareFrame } from './SocialShareFrame'
import { StatCard } from './StatCard'
import { generateJournalText, generateDoodleImage } from '@/lib/api'
import { JournalEntry, MoodType } from '@/types'
import { MOOD_OPTIONS } from '@/lib/constants'
import { Sparkles, BookOpen, Share2, BarChart3 } from 'lucide-react'

type AppStep = 'welcome' | 'mood-select' | 'generating' | 'result' | 'insights'

export function MoodCanvasApp() {
  const { address, isConnected } = useAccount()
  const [currentStep, setCurrentStep] = useState<AppStep>('welcome')
  const [selectedMood, setSelectedMood] = useState<MoodType | null>(null)
  const [journalEntry, setJournalEntry] = useState<JournalEntry | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)
  const [userEntries, setUserEntries] = useState<JournalEntry[]>([])

  // Load user entries from localStorage (in production, this would be from a database)
  useEffect(() => {
    if (address) {
      const stored = localStorage.getItem(`moodcanvas-${address}`)
      if (stored) {
        setUserEntries(JSON.parse(stored))
      }
    }
  }, [address])

  // Save entries to localStorage
  const saveEntry = (entry: JournalEntry) => {
    const updatedEntries = [...userEntries, entry]
    setUserEntries(updatedEntries)
    if (address) {
      localStorage.setItem(`moodcanvas-${address}`, JSON.stringify(updatedEntries))
    }
  }

  const handleMoodSelect = async (mood: MoodType) => {
    setSelectedMood(mood)
    setCurrentStep('generating')
    setIsGenerating(true)

    try {
      // Generate text and image in parallel
      const [text, imageUrl] = await Promise.all([
        generateJournalText(mood),
        generateDoodleImage(mood, `A doodle representing the feeling of ${mood}`)
      ])

      const newEntry: JournalEntry = {
        entryId: `entry-${Date.now()}`,
        userId: address || 'anonymous',
        moodInput: mood,
        generatedText: text,
        generatedDoodleUrl: imageUrl,
        timestamp: new Date(),
      }

      setJournalEntry(newEntry)
      setCurrentStep('result')
    } catch (error) {
      console.error('Error generating content:', error)
      // Fallback content
      const fallbackEntry: JournalEntry = {
        entryId: `entry-${Date.now()}`,
        userId: address || 'anonymous',
        moodInput: mood,
        generatedText: `Today I'm feeling ${mood}. It's a unique emotional experience that deserves to be captured and remembered.`,
        generatedDoodleUrl: 'https://via.placeholder.com/512x512/cccccc/666666?text=Mood+Doodle',
        timestamp: new Date(),
      }
      setJournalEntry(fallbackEntry)
      setCurrentStep('result')
    } finally {
      setIsGenerating(false)
    }
  }

  const handleMintSuccess = (tokenId: string, txHash: string) => {
    if (journalEntry) {
      const mintedEntry = {
        ...journalEntry,
        tokenId,
      }
      saveEntry(mintedEntry)
      setJournalEntry(mintedEntry)
    }
  }

  const handleRegenerate = () => {
    if (selectedMood) {
      handleMoodSelect(selectedMood)
    }
  }

  const getMoodStats = () => {
    const moodCounts = userEntries.reduce((acc, entry) => {
      acc[entry.moodInput] = (acc[entry.moodInput] || 0) + 1
      return acc
    }, {} as Record<string, number>)

    const totalEntries = userEntries.length
    const mostFrequentMood = Object.entries(moodCounts).reduce((a, b) =>
      moodCounts[a[0]] > moodCounts[b[0]] ? a : b
    )

    return {
      totalEntries,
      mostFrequentMood: mostFrequentMood[0],
      moodDistribution: moodCounts,
    }
  }

  const renderWelcome = () => (
    <motion.div
      className="text-center space-y-8"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="space-y-4">
        <motion.div
          className="text-6xl"
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
        >
          🎨
        </motion.div>
        <h1 className="text-4xl font-bold text-primary">MoodCanvas NFT</h1>
        <p className="text-xl text-subtle max-w-2xl mx-auto">
          Transform your daily moods into beautiful AI-generated journal entries and mint them as unique NFTs on Base
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
        <motion.div
          className="card text-center"
          whileHover={{ y: -5 }}
        >
          <Sparkles className="w-8 h-8 text-accent mx-auto mb-3" />
          <h3 className="font-semibold mb-2">AI-Powered Creation</h3>
          <p className="text-sm text-subtle">Let AI transform your mood into poetic journal entries and unique doodles</p>
        </motion.div>

        <motion.div
          className="card text-center"
          whileHover={{ y: -5 }}
        >
          <BookOpen className="w-8 h-8 text-primary mx-auto mb-3" />
          <h3 className="font-semibold mb-2">NFT Minting</h3>
          <p className="text-sm text-subtle">Own your emotional journey as verifiable digital assets on Base</p>
        </motion.div>

        <motion.div
          className="card text-center"
          whileHover={{ y: -5 }}
        >
          <Share2 className="w-8 h-8 text-accent mx-auto mb-3" />
          <h3 className="font-semibold mb-2">Social Sharing</h3>
          <p className="text-sm text-subtle">Share your mood NFTs with the Farcaster community</p>
        </motion.div>
      </div>

      <motion.button
        className="btn btn-primary text-lg px-8 py-4"
        onClick={() => setCurrentStep('mood-select')}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        Start Your Mood Journey
      </motion.button>
    </motion.div>
  )

  const renderMoodSelect = () => (
    <div className="max-w-4xl mx-auto">
      <MoodInputPicker
        onMoodSelect={handleMoodSelect}
        selectedMood={selectedMood || undefined}
      />
    </div>
  )

  const renderGenerating = () => (
    <motion.div
      className="text-center space-y-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <div className="space-y-4">
        <motion.div
          className="text-6xl"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          🎨
        </motion.div>
        <h2 className="text-2xl font-bold">Creating Your Mood Canvas</h2>
        <p className="text-subtle">AI is crafting your unique journal entry and doodle...</p>
      </div>
    </motion.div>
  )

  const renderResult = () => (
    <div className="max-w-4xl mx-auto space-y-8">
      {journalEntry && (
        <>
          <AIDoodleDisplay
            imageUrl={journalEntry.generatedDoodleUrl}
            text={journalEntry.generatedText}
            isLoading={isGenerating}
            onRegenerate={handleRegenerate}
          />

          <div className="grid md:grid-cols-2 gap-6">
            <NFTMintButton
              imageUrl={journalEntry.generatedDoodleUrl}
              text={journalEntry.generatedText}
              mood={journalEntry.moodInput}
              onMintSuccess={handleMintSuccess}
              disabled={!isConnected}
            />

            <SocialShareFrame
              entry={journalEntry}
              onShare={() => console.log('Shared to Farcaster')}
            />
          </div>

          <div className="text-center">
            <button
              className="btn btn-secondary mr-4"
              onClick={() => setCurrentStep('mood-select')}
            >
              Create Another Entry
            </button>
            <button
              className="btn btn-primary"
              onClick={() => setCurrentStep('insights')}
            >
              <BarChart3 className="w-4 h-4 mr-2" />
              View Insights
            </button>
          </div>
        </>
      )}
    </div>
  )

  const renderInsights = () => {
    const stats = getMoodStats()

    return (
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-4">Your Mood Insights</h2>
          <p className="text-subtle">Discover patterns in your emotional journey</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <StatCard
            title="Total Entries"
            value={stats.totalEntries}
            subtitle="Journal entries created"
            icon="calendar"
          />
          <StatCard
            title="Most Frequent Mood"
            value={MOOD_OPTIONS.find(m => m.value === stats.mostFrequentMood)?.label || 'None'}
            subtitle="Your dominant emotion"
            icon="trend"
            variant="moodTrend"
          />
          <StatCard
            title="Current Streak"
            value="3 days"
            subtitle="Consecutive journaling"
            icon="target"
          />
        </div>

        <div className="card">
          <h3 className="text-lg font-semibold mb-4">Mood Distribution</h3>
          <div className="space-y-3">
            {Object.entries(stats.moodDistribution).map(([mood, count]) => {
              const percentage = Math.round((count / stats.totalEntries) * 100)
              const moodOption = MOOD_OPTIONS.find(m => m.value === mood)
              return (
                <div key={mood} className="flex items-center space-x-3">
                  <span className="text-lg">{moodOption?.emoji}</span>
                  <span className="flex-1 text-sm">{moodOption?.label}</span>
                  <div className="flex-1 bg-subtle rounded-full h-2">
                    <div
                      className="bg-primary h-2 rounded-full transition-all duration-500"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                  <span className="text-sm text-subtle w-12">{percentage}%</span>
                </div>
              )
            })}
          </div>
        </div>

        <div className="text-center">
          <button
            className="btn btn-primary"
            onClick={() => setCurrentStep('mood-select')}
          >
            Create New Entry
          </button>
        </div>
      </div>
    )
  }

  return (
    <AppShell>
      <AnimatePresence mode="wait">
        {currentStep === 'welcome' && (
          <motion.div
            key="welcome"
            exit={{ opacity: 0, y: -20 }}
          >
            {renderWelcome()}
          </motion.div>
        )}

        {currentStep === 'mood-select' && (
          <motion.div
            key="mood-select"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            {renderMoodSelect()}
          </motion.div>
        )}

        {currentStep === 'generating' && (
          <motion.div
            key="generating"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {renderGenerating()}
          </motion.div>
        )}

        {currentStep === 'result' && (
          <motion.div
            key="result"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            {renderResult()}
          </motion.div>
        )}

        {currentStep === 'insights' && (
          <motion.div
            key="insights"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
          >
            {renderInsights()}
          </motion.div>
        )}
      </AnimatePresence>
    </AppShell>
  )
}

