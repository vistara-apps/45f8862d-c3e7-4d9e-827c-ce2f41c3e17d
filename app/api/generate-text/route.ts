import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { mood } = await request.json()

    if (!mood) {
      return NextResponse.json(
        { error: 'Mood is required' },
        { status: 400 }
      )
    }

    // Mock AI response for now
    const responses: Record<string, string> = {
      joyful: "Today I'm filled with an incredible sense of joy that radiates from within. The simple pleasures of life - a warm cup of coffee, the sound of birds singing, the smile of a loved one - all contribute to this beautiful feeling. It's as if the world is painted in brighter colors, and every moment feels like a gift.",
      sad: "Today sadness wraps around me like a familiar blanket. It's not overwhelming, but present - a quiet ache that reminds me of life's complexities. I'm allowing myself to feel this emotion, knowing it's part of the human experience and that brighter days will come.",
      anxious: "My mind races with thoughts and worries today. The uncertainty of tomorrow creates a tightness in my chest, making it hard to fully relax. I'm working on grounding myself in the present moment, taking deep breaths, and reminding myself that this feeling will pass.",
      peaceful: "A deep sense of calm has settled over me today. My mind is quiet, my body relaxed, and I feel connected to the present moment. This peace feels earned - a reward for the work I've done to create space for stillness in my life.",
      excited: "Excitement bubbles up inside me like champagne! There's something wonderful on the horizon - a new opportunity, an upcoming adventure, or simply the promise of tomorrow. This energy makes everything feel possible and fills me with anticipation.",
      angry: "Anger simmers beneath the surface today, fueled by frustrations and disappointments. I'm acknowledging these feelings rather than suppressing them, channeling this energy into positive action and clear communication about what matters to me."
    }

    const generatedText = responses[mood] || `I'm feeling ${mood} today. This emotion is teaching me something valuable about myself and my journey.`

    return NextResponse.json({
      success: true,
      text: generatedText
    })

  } catch (error) {
    console.error('Error in generate-text API:', error)
    return NextResponse.json(
      { error: 'Failed to generate journal text' },
      { status: 500 }
    )
  }
}

