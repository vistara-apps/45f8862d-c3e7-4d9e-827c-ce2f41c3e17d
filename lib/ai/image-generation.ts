import OpenAI from 'openai'
import { generateDoodlePrompt } from './prompts'
import { MoodType } from '../types'

const openai = process.env.OPENAI_API_KEY ? new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  dangerouslyAllowBrowser: true, // Note: In production, this should be done server-side
}) : null

export class ImageGenerationService {
  static async generateDoodle(mood: MoodType, journalText: string): Promise<string> {
    try {
      if (!openai) {
        // Fallback for demo/development - return a placeholder image URL
        return `https://via.placeholder.com/1024x1024/3b82f6/ffffff?text=${encodeURIComponent(mood)}+Doodle`
      }

      const prompt = generateDoodlePrompt(mood, journalText)

      const response = await openai.images.generate({
        model: 'dall-e-3',
        prompt,
        size: '1024x1024',
        quality: 'standard',
        n: 1,
      })

      const imageUrl = response.data?.[0]?.url

      if (!imageUrl) {
        throw new Error('No image generated')
      }

      return imageUrl
    } catch (error) {
      console.error('Error generating doodle:', error)
      // Fallback placeholder image
      return `https://via.placeholder.com/1024x1024/3b82f6/ffffff?text=${encodeURIComponent(mood)}+Doodle`
    }
  }

  static async generateMoodChart(moodData: Record<string, number>): Promise<string> {
    try {
      if (!openai) {
        // Fallback for demo/development
        return `https://via.placeholder.com/1024x1024/10b981/ffffff?text=Mood+Chart`
      }

      // Create a simple visualization prompt based on mood data
      const topMoods = Object.entries(moodData)
        .sort(([,a], [,b]) => b - a)
        .slice(0, 5)
        .map(([mood, count]) => `${mood}: ${count}`)
        .join(', ')

      const prompt = `Create a simple, clean chart visualization showing mood distribution. The top moods are: ${topMoods}. Make it a minimalist bar chart or pie chart with soft colors, suitable for a journal or mood tracking app. White background, clean design.`

      const response = await openai.images.generate({
        model: 'dall-e-3',
        prompt,
        size: '1024x1024',
        quality: 'standard',
        n: 1,
      })

      return response.data?.[0]?.url || `https://via.placeholder.com/1024x1024/10b981/ffffff?text=Mood+Chart`
    } catch (error) {
      console.error('Error generating mood chart:', error)
      return `https://via.placeholder.com/1024x1024/10b981/ffffff?text=Mood+Chart`
    }
  }
}

