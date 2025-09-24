import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'MoodCanvas NFT',
  description: 'Journal your moods, mint your memories as NFTs',
  keywords: ['NFT', 'journal', 'mood', 'blockchain', 'Base', 'Farcaster'],
  authors: [{ name: 'MoodCanvas Team' }],
  viewport: 'width=device-width, initial-scale=1',
  themeColor: 'hsl(240 85% 60%)',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}

