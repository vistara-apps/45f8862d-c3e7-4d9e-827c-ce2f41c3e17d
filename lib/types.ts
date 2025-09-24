export interface User {
  userId: string
  farcasterId?: string
  walletAddress?: string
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
  transactionHash?: string
  isMinted: boolean
}

export type MoodType =
  | 'joyful'
  | 'excited'
  | 'peaceful'
  | 'grateful'
  | 'hopeful'
  | 'content'
  | 'neutral'
  | 'anxious'
  | 'sad'
  | 'angry'
  | 'frustrated'
  | 'overwhelmed'
  | 'lonely'
  | 'tired'
  | 'confused'

export interface MoodEmoji {
  mood: MoodType
  emoji: string
  label: string
  color: string
}

export const MOOD_EMOJIS: Record<MoodType, MoodEmoji> = {
  joyful: { mood: 'joyful', emoji: '😊', label: 'Joyful', color: 'hsl(45, 86%, 83%)' },
  excited: { mood: 'excited', emoji: '🤩', label: 'Excited', color: 'hsl(280, 87%, 84%)' },
  peaceful: { mood: 'peaceful', emoji: '😌', label: 'Peaceful', color: 'hsl(180, 52%, 80%)' },
  grateful: { mood: 'grateful', emoji: '🙏', label: 'Grateful', color: 'hsl(120, 60%, 70%)' },
  hopeful: { mood: 'hopeful', emoji: '🌟', label: 'Hopeful', color: 'hsl(60, 100%, 75%)' },
  content: { mood: 'content', emoji: '😊', label: 'Content', color: 'hsl(90, 50%, 75%)' },
  neutral: { mood: 'neutral', emoji: '😐', label: 'Neutral', color: 'hsl(0, 0%, 80%)' },
  anxious: { mood: 'anxious', emoji: '😰', label: 'Anxious', color: 'hsl(45, 100%, 70%)' },
  sad: { mood: 'sad', emoji: '😢', label: 'Sad', color: 'hsl(210, 60%, 75%)' },
  angry: { mood: 'angry', emoji: '😠', label: 'Angry', color: 'hsl(0, 80%, 70%)' },
  frustrated: { mood: 'frustrated', emoji: '😤', label: 'Frustrated', color: 'hsl(15, 80%, 70%)' },
  overwhelmed: { mood: 'overwhelmed', emoji: '😵', label: 'Overwhelmed', color: 'hsl(300, 50%, 75%)' },
  lonely: { mood: 'lonely', emoji: '😔', label: 'Lonely', color: 'hsl(220, 40%, 75%)' },
  tired: { mood: 'tired', emoji: '😴', label: 'Tired', color: 'hsl(240, 30%, 75%)' },
  confused: { mood: 'confused', emoji: '😕', label: 'Confused', color: 'hsl(30, 50%, 75%)' },
}

export interface MoodAnalysis {
  totalEntries: number
  averageMood: MoodType
  moodDistribution: Record<MoodType, number>
  trends: MoodTrend[]
  insights: string[]
}

export interface MoodTrend {
  date: string
  mood: MoodType
  count: number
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

export interface FrameData {
  fid: number
  url: string
  messageHash: string
  timestamp: number
  network: number
  buttonIndex: number
  inputText?: string
  state?: string
}

