'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import AppShell from '@/components/ui/AppShell'
import MoodInputPicker from '@/components/ui/MoodInputPicker'
import AIDoodleDisplay from '@/components/ui/AIDoodleDisplay'
import NFTMintButton from '@/components/ui/NFTMintButton'
import SocialShareFrame from '@/components/ui/SocialShareFrame'
import { MoodType } from '@/lib/types'
import { Database } from '@/lib/database'
import { TextGenerationService } from '@/lib/ai/text-generation'
import { ImageGenerationService } from '@/lib/ai/image-generation'
import { NFTService } from '@/lib/blockchain/nft'
import { PinataService } from '@/lib/storage/pinata'

export default function HomePage() {
  const router = useRouter()
  const [currentUser, setCurrentUser] = useState<any>(null)
  const [selectedMood, setSelectedMood] = useState<MoodType | null>(null)
  const [generatedText, setGeneratedText] = useState('')
  const [generatedImageUrl, setGeneratedImageUrl] = useState('')
  const [isGeneratingText, setIsGeneratingText] = useState(false)
  const [isGeneratingImage, setIsGeneratingImage] = useState(false)
  const [currentEntry, setCurrentEntry] = useState<any>(null)
  const [error, setError] = useState('')

  useEffect(() => {
    const loadUser = async () => {
      const user = await Database.getCurrentUser()
      setCurrentUser(user)
    }
    loadUser()
  }, [])

  const handleMoodSelect = async (mood: MoodType) => {
    if (!currentUser) return

    setSelectedMood(mood)
    setError('')
    setIsGeneratingText(true)

    try {
      // Generate journal text
      const text = await TextGenerationService.generateJournalEntry(mood)
      setGeneratedText(text)

      // Create entry in database
      const entry = await Database.createEntry(
        currentUser.userId,
        mood,
        text
      )
      setCurrentEntry(entry)

      // Generate doodle
      setIsGeneratingImage(true)
      const imageUrl = await ImageGenerationService.generateDoodle(mood, text)

      // Upload to IPFS
      const ipfsUrl = await PinataService.uploadImage(imageUrl)
      setGeneratedImageUrl(ipfsUrl)

      // Update entry with image URL
      await Database.updateEntry(entry.entryId, {
        generatedDoodleUrl: ipfsUrl
      })

    } catch (err) {
      setError(err instanceof Error ? err.message : 'Generation failed')
    } finally {
      setIsGeneratingText(false)
      setIsGeneratingImage(false)
    }
  }

  const handleRegenerateImage = async () => {
    if (!selectedMood || !generatedText) return

    setIsGeneratingImage(true)
    setError('')

    try {
      const imageUrl = await ImageGenerationService.generateDoodle(selectedMood, generatedText)
      const ipfsUrl = await PinataService.uploadImage(imageUrl)
      setGeneratedImageUrl(ipfsUrl)

      if (currentEntry) {
        await Database.updateEntry(currentEntry.entryId, {
          generatedDoodleUrl: ipfsUrl
        })
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Image regeneration failed')
    } finally {
      setIsGeneratingImage(false)
    }
  }

  const handleMintNFT = async () => {
    if (!currentEntry || !currentUser?.walletAddress) {
      setError('Wallet not connected or no entry to mint')
      return { success: false, error: 'Wallet not connected or no entry to mint' }
    }

    try {
      const result = await NFTService.mintJournalEntry(
        currentEntry,
        currentUser.walletAddress as `0x${string}`
      )

      if (result.success && result.tokenId && result.transactionHash) {
        await Database.markAsMinted(
          currentEntry.entryId,
          NFTService.contractAddress,
          result.tokenId,
          result.transactionHash
        )
        setCurrentEntry({ ...currentEntry, isMinted: true, tokenId: result.tokenId })
      }

      return result
    } catch (err) {
      const error = err instanceof Error ? err.message : 'Minting failed'
      setError(error)
      return { success: false, error }
    }
  }

  const handleShare = () => {
    if (currentEntry) {
      // In a real app, this would open Farcaster share dialog
      navigator.share?.({
        title: 'My MoodCanvas Journal Entry',
        text: `Check out my ${selectedMood} mood journal entry!`,
        url: `${window.location.origin}/entry/${currentEntry.entryId}`
      })
    }
  }

  return (
    <AppShell>
      <div className="space-y-6">
        {!selectedMood ? (
          <MoodInputPicker onMoodSelect={handleMoodSelect} />
        ) : (
          <div className="space-y-6">
            {/* Generated Content */}
            <div className="bg-surface rounded-lg p-4 border border-subtle">
              <h3 className="text-heading font-semibold text-text mb-3">
                Your Journal Entry
              </h3>
              {isGeneratingText ? (
                <div className="flex items-center justify-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                  <span className="ml-3 text-subtle">Generating your journal entry...</span>
                </div>
              ) : (
                <div className="prose prose-sm max-w-none">
                  <p className="text-body text-text leading-relaxed whitespace-pre-wrap">
                    {generatedText}
                  </p>
                </div>
              )}
            </div>

            {/* AI Doodle */}
            <AIDoodleDisplay
              imageUrl={generatedImageUrl}
              isLoading={isGeneratingImage}
              onRegenerate={handleRegenerateImage}
              mood={selectedMood}
              error={error}
            />

            {/* NFT Minting */}
            {currentEntry && generatedImageUrl && !isGeneratingImage && (
              <NFTMintButton
                onMint={handleMintNFT}
                isMinted={currentEntry.isMinted}
                tokenId={currentEntry.tokenId}
                disabled={!currentUser?.walletAddress}
              />
            )}

            {/* Social Sharing */}
            {currentEntry && generatedImageUrl && (
              <SocialShareFrame
                entryId={currentEntry.entryId}
                mood={selectedMood}
                imageUrl={generatedImageUrl}
                onShare={handleShare}
              />
            )}

            {/* Actions */}
            <div className="flex space-x-3">
              <button
                onClick={() => {
                  setSelectedMood(null)
                  setGeneratedText('')
                  setGeneratedImageUrl('')
                  setCurrentEntry(null)
                  setError('')
                }}
                className="flex-1 px-4 py-3 bg-surface border border-subtle rounded-lg text-text hover:bg-bg transition-colors"
              >
                Create New Entry
              </button>
              <button
                onClick={() => router.push('/gallery')}
                className="flex-1 px-4 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
              >
                View Gallery
              </button>
            </div>
          </div>
        )}

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-red-800 text-sm">{error}</p>
          </div>
        )}
      </div>
    </AppShell>
  )
}

