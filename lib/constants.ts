import { MoodOption } from '@/types'

export const MOOD_OPTIONS: MoodOption[] = [
  { value: 'happy', label: 'Happy', emoji: '😊', color: 'bg-yellow-400' },
  { value: 'sad', label: 'Sad', emoji: '😢', color: 'bg-blue-400' },
  { value: 'excited', label: 'Excited', emoji: '🤩', color: 'bg-pink-400' },
  { value: 'anxious', label: 'Anxious', emoji: '😰', color: 'bg-orange-400' },
  { value: 'calm', label: 'Calm', emoji: '😌', color: 'bg-green-400' },
  { value: 'angry', label: 'Angry', emoji: '😠', color: 'bg-red-400' },
  { value: 'confused', label: 'Confused', emoji: '😕', color: 'bg-purple-400' },
  { value: 'peaceful', label: 'Peaceful', emoji: '🕊️', color: 'bg-teal-400' },
  { value: 'energetic', label: 'Energetic', emoji: '⚡', color: 'bg-yellow-500' },
  { value: 'tired', label: 'Tired', emoji: '😴', color: 'bg-gray-400' },
]

export const NFT_CONTRACT_ADDRESS = process.env.NEXT_PUBLIC_NFT_CONTRACT_ADDRESS || ''
export const PINATA_API_KEY = process.env.NEXT_PUBLIC_PINATA_API_KEY || ''
export const PINATA_SECRET_KEY = process.env.NEXT_PUBLIC_PINATA_SECRET_KEY || ''
export const OPENAI_API_KEY = process.env.NEXT_PUBLIC_OPENAI_API_KEY || ''

// Base network configuration
export const BASE_CHAIN_ID = 8453
export const BASE_RPC_URL = 'https://mainnet.base.org'

// Minting fee in ETH (0.01 ETH = ~$0.50 at current prices)
export const MINTING_FEE = '0.01'

