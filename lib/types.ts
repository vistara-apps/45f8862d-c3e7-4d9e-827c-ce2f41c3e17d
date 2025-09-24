export interface User {
  userId: string
  farcasterId?: string
  walletAddress: string
  journalEntries: JournalEntry[]
  createdAt: Date
  updatedAt: Date
}

export interface JournalEntry {
  entryId: string
  userId: string
  moodInput: MoodType
  generatedText: string
  generatedDoodleUrl?: string
  timestamp: Date
  nftContractAddress?: string
  tokenId?: string
  isMinted: boolean
  metadata?: NFTMetadata
}

export interface NFTMetadata {
  name: string
  description: string
  image: string
  attributes: NFTAttribute[]
  external_url?: string
}

export interface NFTAttribute {
  trait_type: string
  value: string | number
}

export type MoodType =
  | 'joyful' | 'excited' | 'peaceful' | 'grateful' | 'hopeful'
  | 'proud' | 'content' | 'optimistic' | 'playful' | 'loving'
  | 'sad' | 'anxious' | 'angry' | 'frustrated' | 'lonely'
  | 'overwhelmed' | 'disappointed' | 'guilty' | 'ashamed' | 'jealous'
  | 'neutral' | 'thoughtful' | 'curious' | 'confused' | 'tired'
  | 'bored' | 'hungry' | 'sick'

export interface MoodAnalysis {
  totalEntries: number
  moodFrequency: Record<MoodType, number>
  averageMood: MoodType
  trends: MoodTrend[]
  insights: string[]
  lastUpdated: Date
}

export interface MoodTrend {
  period: 'week' | 'month'
  mood: MoodType
  count: number
  percentage: number
}

export interface AIResponse {
  text: string
  doodleUrl?: string
  error?: string
}

export interface MintResult {
  success: boolean
  transactionHash?: string
  tokenId?: string
  contractAddress?: string
  error?: string
}

export interface FrameData {
  title: string
  description: string
  image: string
  buttons: FrameButton[]
}

export interface FrameButton {
  label: string
  action: 'post' | 'link'
  target?: string
}

