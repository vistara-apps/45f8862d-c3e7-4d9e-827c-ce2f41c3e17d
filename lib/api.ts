import { NFTMetadata } from '@/types'
import { PINATA_API_KEY, PINATA_SECRET_KEY } from './constants'

export async function generateJournalText(mood: string): Promise<string> {
  try {
    // For demo purposes, return a pre-written response
    // In production, integrate with OpenAI API
    const responses: Record<string, string> = {
      happy: "Today I'm feeling incredibly happy! The sun seems brighter, colors more vibrant, and every moment feels like a gift. This joy bubbles up from within, reminding me of the simple beauty in everyday life.",
      sad: "Today sadness washes over me like a gentle rain. It's a quiet ache, a reminder of life's tender moments. Yet even in this melancholy, I find a strange comfort in feeling deeply.",
      excited: "Excitement courses through my veins like electricity! The future feels limitless, possibilities endless. This energy propels me forward, turning ordinary moments into extraordinary adventures.",
      anxious: "Anxiety flutters in my chest like restless butterflies. Thoughts race ahead, planning and worrying. Yet beneath it all, I know this too shall pass, and I'm learning to breathe through the storm.",
      calm: "A profound sense of calm envelops me today. Like still waters reflecting the sky, my mind is peaceful and clear. In this tranquility, I find strength and clarity.",
      angry: "Anger burns within me, hot and insistent. It's a fire that demands attention, pointing to things that need to change. This passion, when channeled, can be a powerful force for good.",
      confused: "Confusion clouds my thoughts like morning mist. Nothing seems clear, directions uncertain. Yet in this uncertainty, I sense the beginning of new understanding.",
      peaceful: "Peace fills my soul today, deep and abiding. Like a quiet meadow at dawn, everything feels right with the world. This serenity nourishes my spirit.",
      energetic: "Energy surges through me, vibrant and alive! Every cell buzzes with possibility, ready for action. This vitality makes me feel invincible, capable of anything.",
      tired: "Weariness settles over me like a heavy blanket. My body and mind crave rest, quiet moments of renewal. In this tiredness, I honor the need for gentle care and restoration."
    }

    return responses[mood] || `Today I'm feeling ${mood}. It's a unique emotional experience that deserves to be captured and remembered.`
  } catch (error) {
    console.error('Error generating journal text:', error)
    return `Today I'm feeling ${mood}. It's a complex emotion that deserves reflection and understanding.`
  }
}

export async function generateDoodleImage(mood: string, text: string): Promise<string> {
  try {
    // For demo purposes, return mood-specific placeholder images
    // In production, integrate with DALL-E or similar service
    const moodImages: Record<string, string> = {
      happy: 'https://via.placeholder.com/512x512/yellow/green?text=Happy+Doodle',
      sad: 'https://via.placeholder.com/512x512/blue/grey?text=Sad+Doodle',
      excited: 'https://via.placeholder.com/512x512/pink/red?text=Excited+Doodle',
      anxious: 'https://via.placeholder.com/512x512/orange/yellow?text=Anxious+Doodle',
      calm: 'https://via.placeholder.com/512x512/blue/white?text=Calm+Doodle',
      angry: 'https://via.placeholder.com/512x512/red/black?text=Angry+Doodle',
      confused: 'https://via.placeholder.com/512x512/purple/grey?text=Confused+Doodle',
      peaceful: 'https://via.placeholder.com/512x512/teal/white?text=Peaceful+Doodle',
      energetic: 'https://via.placeholder.com/512x512/yellow/red?text=Energetic+Doodle',
      tired: 'https://via.placeholder.com/512x512/grey/black?text=Tired+Doodle'
    }

    return moodImages[mood] || 'https://via.placeholder.com/512x512/cccccc/666666?text=Mood+Doodle'
  } catch (error) {
    console.error('Error generating doodle image:', error)
    return 'https://via.placeholder.com/512x512/cccccc/666666?text=Mood+Doodle'
  }
}

export async function uploadToPinata(file: File | string, isImage: boolean = false): Promise<string> {
  try {
    const formData = new FormData()

    if (typeof file === 'string') {
      // If it's a URL, we need to fetch it first
      const response = await fetch(file)
      const blob = await response.blob()
      formData.append('file', blob, `mood-doodle-${Date.now()}.png`)
    } else {
      formData.append('file', file)
    }

    const uploadResponse = await fetch('https://api.pinata.cloud/pinning/pinFileToIPFS', {
      method: 'POST',
      headers: {
        'pinata_api_key': PINATA_API_KEY,
        'pinata_secret_api_key': PINATA_SECRET_KEY,
      },
      body: formData,
    })

    if (!uploadResponse.ok) {
      throw new Error('Failed to upload to Pinata')
    }

    const result = await uploadResponse.json()
    return `https://gateway.pinata.cloud/ipfs/${result.IpfsHash}`
  } catch (error) {
    console.error('Error uploading to Pinata:', error)
    throw error
  }
}

export async function uploadMetadataToPinata(metadata: NFTMetadata): Promise<string> {
  try {
    const uploadResponse = await fetch('https://api.pinata.cloud/pinning/pinJSONToIPFS', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'pinata_api_key': PINATA_API_KEY,
        'pinata_secret_api_key': PINATA_SECRET_KEY,
      },
      body: JSON.stringify(metadata),
    })

    if (!uploadResponse.ok) {
      throw new Error('Failed to upload metadata to Pinata')
    }

    const result = await uploadResponse.json()
    return `https://gateway.pinata.cloud/ipfs/${result.IpfsHash}`
  } catch (error) {
    console.error('Error uploading metadata to Pinata:', error)
    throw error
  }
}
