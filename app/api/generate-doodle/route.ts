import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { mood, journalText } = await request.json()

    if (!mood) {
      return NextResponse.json(
        { error: 'Mood is required' },
        { status: 400 }
      )
    }

    // Mock doodle generation for now
    // In production, this would call OpenAI DALL-E or similar
    const mockImageUrls: Record<string, string> = {
      joyful: 'https://via.placeholder.com/400x400/FFD700/000000?text=Joyful+Doodle',
      sad: 'https://via.placeholder.com/400x400/4682B4/FFFFFF?text=Sad+Doodle',
      anxious: 'https://via.placeholder.com/400x400/FF6347/FFFFFF?text=Anxious+Doodle',
      peaceful: 'https://via.placeholder.com/400x400/98FB98/000000?text=Peaceful+Doodle',
      excited: 'https://via.placeholder.com/400x400/FF69B4/FFFFFF?text=Excited+Doodle',
      angry: 'https://via.placeholder.com/400x400/DC143C/FFFFFF?text=Angry+Doodle',
    }

    const imageUrl = mockImageUrls[mood] || 'https://via.placeholder.com/400x400/C0C0C0/000000?text=Mood+Doodle'

    return NextResponse.json({
      success: true,
      imageUrl,
      prompt: `A simple doodle representing the feeling of ${mood}`
    })

  } catch (error) {
    console.error('Error in generate-doodle API:', error)
    return NextResponse.json(
      { error: 'Failed to generate doodle image' },
      { status: 500 }
    )
  }
}

