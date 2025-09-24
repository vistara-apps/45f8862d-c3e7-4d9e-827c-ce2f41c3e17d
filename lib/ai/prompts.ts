import { MoodType } from '../types'

export const MOOD_PROMPTS: Record<MoodType, string> = {
  joyful: "I'm feeling incredibly joyful and happy today. Write a reflective journal entry about this positive emotion and what might be causing it.",
  excited: "I'm feeling excited and enthusiastic! Write a journal entry capturing this energy and what I'm looking forward to.",
  peaceful: "I'm feeling peaceful and calm. Write a serene journal entry about this state of tranquility.",
  grateful: "I'm feeling grateful and appreciative. Write a journal entry expressing gratitude for the good things in my life.",
  hopeful: "I'm feeling hopeful and optimistic. Write a journal entry about my positive outlook and future aspirations.",
  content: "I'm feeling content and satisfied. Write a journal entry about finding peace in the present moment.",
  neutral: "I'm feeling neutral and balanced. Write a journal entry about this middle ground emotional state.",
  anxious: "I'm feeling anxious and worried. Write a journal entry exploring these feelings and what might be causing them.",
  sad: "I'm feeling sad and down. Write a journal entry processing these emotions and finding some perspective.",
  angry: "I'm feeling angry and frustrated. Write a journal entry about what's upsetting me and how to move forward.",
  frustrated: "I'm feeling frustrated and stuck. Write a journal entry about what's blocking me and potential solutions.",
  overwhelmed: "I'm feeling overwhelmed and stressed. Write a journal entry about managing these intense feelings.",
  lonely: "I'm feeling lonely and isolated. Write a journal entry about connection and reaching out to others.",
  tired: "I'm feeling tired and exhausted. Write a journal entry about rest, recovery, and self-care.",
  confused: "I'm feeling confused and uncertain. Write a journal entry about clarifying my thoughts and next steps.",
}

export function generateJournalPrompt(mood: MoodType): string {
  return `You are a compassionate and insightful AI journal assistant. The user is feeling ${mood} and wants you to write a personal journal entry for them.

${MOOD_PROMPTS[mood]}

Guidelines for the journal entry:
- Write in first person as if the user is writing it themselves
- Keep it between 150-300 words
- Be authentic, empathetic, and supportive
- Include specific observations about emotions and thoughts
- End on a constructive or reflective note
- Use natural, conversational language

The journal entry should feel personal and genuine, helping the user process their emotions.`
}

export function generateDoodlePrompt(mood: MoodType, journalText: string): string {
  const moodDescriptions: Record<MoodType, string> = {
    joyful: "bright, colorful, with warm yellows and oranges, flowing lines",
    excited: "dynamic, energetic, with bold colors and sharp angles",
    peaceful: "soft, gentle, with cool blues and greens, smooth curves",
    grateful: "warm, golden, with soft lighting and gentle patterns",
    hopeful: "light, airy, with pastel colors and upward flowing lines",
    content: "balanced, harmonious, with earth tones and symmetrical elements",
    neutral: "subtle, muted colors, clean and minimal design",
    anxious: "chaotic, with jagged lines and contrasting colors",
    sad: "soft, muted blues and grays, with gentle, drooping curves",
    angry: "sharp, red and black, with angular and aggressive lines",
    frustrated: "tangled, with overlapping lines and blocked paths",
    overwhelmed: "crowded, with many elements and intense colors",
    lonely: "sparse, with isolated elements and cool, distant colors",
    tired: "soft, faded colors, with gentle and slow curves",
    confused: "abstract, with intersecting lines and unclear forms",
  }

  return `Create a simple, hand-drawn style doodle that visually represents the mood "${mood}" and captures the essence of this journal entry: "${journalText.substring(0, 200)}..."

Style guidelines:
- Simple, minimalist design
- Hand-drawn, sketch-like appearance
- ${moodDescriptions[mood]}
- White background
- No text or words in the image
- Focus on abstract shapes and emotions rather than literal representations

The doodle should be a single, cohesive illustration that someone might draw in a journal.`
}

