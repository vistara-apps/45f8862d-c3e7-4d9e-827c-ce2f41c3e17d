# MoodCanvas NFT

A Base Wallet MiniApp that generates AI-assisted journal pages with text and doodles from daily mood inputs, allowing users to mint and trade them as NFTs.

## Features

- **AI-Powered Journaling**: Express your mood and let AI generate personalized journal entries
- **Visual Mood Expression**: AI-generated doodles that capture your emotional state
- **NFT Minting**: Mint your journal entries as unique NFTs on the Base blockchain
- **Mood Analytics**: Track your emotional patterns and gain insights over time
- **Social Sharing**: Share your mood NFTs on Farcaster with interactive frames
- **Base Wallet Integration**: Seamless wallet connection and transaction handling

## Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript, Tailwind CSS
- **AI**: OpenAI GPT-4 (text generation), DALL-E 3 (image generation)
- **Blockchain**: Base Network, ERC-721 NFTs, ethers.js/viem
- **Storage**: IPFS/Pinata for NFT metadata and images
- **Social**: Farcaster Frames for social sharing

## Getting Started

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd moodcanvas-nft
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```

   Fill in your API keys:
   ```
   OPENAI_API_KEY=your_openai_api_key
   PINATA_API_KEY=your_pinata_api_key
   PINATA_SECRET_KEY=your_pinata_secret_key
   BASE_RPC_URL=https://mainnet.base.org
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open [http://localhost:3000](http://localhost:3000)** in your browser

## Project Structure

```
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   ├── gallery/           # NFT gallery page
│   ├── insights/          # Mood analytics page
│   ├── journal/           # Journal creation page
│   ├── profile/           # User profile page
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── ui/               # Reusable UI components
│   └── ...               # Page-specific components
├── lib/                  # Utility libraries
│   ├── ai/              # AI integration
│   ├── blockchain/      # Blockchain utilities
│   ├── models/          # Data models
│   └── types.ts         # TypeScript types
└── public/              # Static assets
```

## API Routes

- `POST /api/generate-text` - Generate AI journal text based on mood
- `POST /api/generate-doodle` - Generate AI doodle image
- `POST /api/mint-nft` - Mint journal entry as NFT

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `OPENAI_API_KEY` | OpenAI API key for AI generation | Yes |
| `PINATA_API_KEY` | Pinata API key for IPFS storage | Yes |
| `PINATA_SECRET_KEY` | Pinata secret key | Yes |
| `BASE_RPC_URL` | Base network RPC URL | No (defaults to mainnet) |

## Deployment

This app is designed to be deployed as a Base MiniApp. Make sure to:

1. Deploy to a hosting service (Vercel, Netlify, etc.)
2. Configure the Base Wallet integration
3. Set up proper environment variables
4. Test on Base testnet before mainnet deployment

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License - see LICENSE file for details

