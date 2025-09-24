import { NextRequest } from 'next/server'
import { Database } from '../database'
import { FrameData } from '../types'

export class FrameService {
  static parseFrameData(request: NextRequest): FrameData | null {
    try {
      const body = request.body as any

      return {
        fid: body.untrustedData?.fid || 0,
        url: body.untrustedData?.url || '',
        messageHash: body.untrustedData?.messageHash || '',
        timestamp: body.untrustedData?.timestamp || 0,
        network: body.untrustedData?.network || 0,
        buttonIndex: body.untrustedData?.buttonIndex || 1,
        inputText: body.untrustedData?.inputText,
        state: body.untrustedData?.state,
      }
    } catch (error) {
      console.error('Error parsing frame data:', error)
      return null
    }
  }

  static generateFrameHtml(
    imageUrl: string,
    title: string,
    buttons: Array<{ text: string; action?: string }>,
    postUrl?: string
  ): string {
    const buttonElements = buttons.map((button, index) => `
      <meta property="fc:frame:button:${index + 1}" content="${button.text}" />
      ${button.action ? `<meta property="fc:frame:button:${index + 1}:action" content="${button.action}" />` : ''}
    `).join('')

    return `
      <!DOCTYPE html>
      <html>
        <head>
          <meta property="fc:frame" content="vNext" />
          <meta property="fc:frame:image" content="${imageUrl}" />
          <meta property="fc:frame:post_url" content="${postUrl || ''}" />
          ${buttonElements}
          <meta property="og:title" content="${title}" />
          <meta property="og:image" content="${imageUrl}" />
        </head>
        <body>
          <h1>${title}</h1>
        </body>
      </html>
    `
  }

  static async handleFrameAction(
    frameData: FrameData,
    action: string
  ): Promise<{
    imageUrl: string
    title: string
    buttons: Array<{ text: string; action?: string }>
  }> {
    const user = await Database.getUser(frameData.fid.toString())

    switch (action) {
      case 'view_entry':
        // Show a journal entry
        const entries = await Database.getEntries(user?.userId)
        const latestEntry = entries.sort((a, b) =>
          b.timestamp.getTime() - a.timestamp.getTime()
        )[0]

        if (latestEntry) {
          return {
            imageUrl: latestEntry.generatedDoodleUrl || '/default-mood.png',
            title: `Mood: ${latestEntry.moodInput}`,
            buttons: [
              { text: '❤️ Like', action: 'like' },
              { text: 'View Full Entry', action: 'view_full' },
              { text: 'Create New', action: 'create_new' },
            ],
          }
        }

      case 'like':
        return {
          imageUrl: '/liked.png',
          title: 'Thanks for the love! 💖',
          buttons: [
            { text: 'Create Your Own', action: 'create_new' },
            { text: 'View Gallery', action: 'view_gallery' },
          ],
        }

      case 'create_new':
        return {
          imageUrl: '/create-new.png',
          title: 'Ready to journal your mood?',
          buttons: [
            { text: 'Open MoodCanvas', action: 'open_app' },
          ],
        }

      default:
        return {
          imageUrl: '/welcome.png',
          title: 'Welcome to MoodCanvas NFT',
          buttons: [
            { text: 'View My Journal', action: 'view_entry' },
            { text: 'Create New Entry', action: 'create_new' },
          ],
        }
    }
  }
}

