import { JournalEntry, NFTMetadata, NFTAttribute, MoodType } from '../types'
import { MOOD_EMOJIS } from '../types'

export class MetadataService {
  static generateNFTMetadata(entry: JournalEntry): NFTMetadata {
    const moodEmoji = MOOD_EMOJIS[entry.moodInput]

    const attributes: NFTAttribute[] = [
      {
        trait_type: 'Mood',
        value: moodEmoji.label,
      },
      {
        trait_type: 'Date Created',
        value: entry.timestamp.toISOString().split('T')[0],
      },
      {
        trait_type: 'Time Created',
        value: entry.timestamp.toLocaleTimeString('en-US', {
          hour12: false,
          hour: '2-digit',
          minute: '2-digit',
        }),
      },
      {
        trait_type: 'Minted',
        value: entry.isMinted ? 'Yes' : 'No',
      },
    ]

    if (entry.tokenId) {
      attributes.push({
        trait_type: 'Token ID',
        value: parseInt(entry.tokenId),
      })
    }

    return {
      name: `MoodCanvas: ${moodEmoji.label} Journal Entry`,
      description: `${entry.generatedText}\n\nCreated on ${entry.timestamp.toLocaleDateString()} feeling ${moodEmoji.label} ${moodEmoji.emoji}`,
      image: entry.generatedDoodleUrl || '',
      attributes,
      external_url: `${process.env.NEXT_PUBLIC_APP_URL}/entry/${entry.entryId}`,
    }
  }

  static generateCollectionMetadata(): any {
    return {
      name: 'MoodCanvas NFT Collection',
      description: 'A collection of AI-generated journal entries minted as NFTs on Base. Each piece represents a unique moment of emotional expression.',
      image: `${process.env.NEXT_PUBLIC_APP_URL}/collection-image.png`,
      external_link: process.env.NEXT_PUBLIC_APP_URL,
    }
  }

  static generateContractMetadata(): any {
    return {
      name: 'MoodCanvas',
      description: 'Journal your moods, mint your memories as NFTs',
      image: `${process.env.NEXT_PUBLIC_APP_URL}/logo.png`,
      external_link: process.env.NEXT_PUBLIC_APP_URL,
      seller_fee_basis_points: 250, // 2.5% royalty
      fee_recipient: process.env.CONTRACT_FEE_RECIPIENT || '0x0000000000000000000000000000000000000000',
    }
  }
}

