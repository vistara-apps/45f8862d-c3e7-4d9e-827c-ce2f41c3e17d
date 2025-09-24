export interface User {
  userId: string
  farcasterId?: string
  walletAddress: string
  journalEntries: JournalEntry[]
}

export interface JournalEntry {
  entryId: string
  userId: string
  moodInput: string
  generatedText: string
  generatedDoodleUrl: string
  timestamp: Date
  nftContractAddress?: string
  tokenId?: string
}

export type MoodType =
  | 'happy'
  | 'sad'
  | 'excited'
  | 'anxious'
  | 'calm'
  | 'angry'
  | 'confused'
  | 'peaceful'
  | 'energetic'
  | 'tired'

export interface MoodOption {
  value: MoodType
  label: string
  emoji: string
  color: string
}

export interface NFTMetadata {
  name: string
  description: string
  image: string
  attributes: {
    trait_type: string
    value: string
  }[]
}

