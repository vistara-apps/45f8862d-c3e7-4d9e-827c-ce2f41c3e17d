# MoodCanvas NFT

**Journal your moods, mint your memories as NFTs**

A Base Wallet MiniApp that generates AI-assisted journal pages with text and doodles from daily mood inputs, allowing users to mint and trade them as NFTs.

## Features

- 🎨 **AI-Powered Journal Generation**: Transform your mood into poetic text and unique doodles
- ⛓️ **NFT Minting**: Mint your emotional expressions as NFTs on Base blockchain
- 🌐 **Social Sharing**: Share your mood NFTs on Farcaster
- 📊 **Mood Analytics**: Track patterns and insights in your emotional journey
- 🎯 **Base MiniApp**: Seamless integration with Base Wallet

## Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS, Framer Motion
- **Blockchain**: Base, Wagmi, Viem
- **AI**: OpenAI GPT-4 & DALL-E 3
- **Storage**: IPFS (Pinata)
- **Social**: Farcaster Frames

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Base Wallet
- API Keys (see below)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd moodcanvas-nft
```

2. Install dependencies:
```bash
npm install
```

3. Copy environment variables:
```bash
cp .env.example .env.local
```

4. Fill in your API keys in `.env.local`

### Environment Variables

```env
# OpenAI API Key for AI text and image generation
NEXT_PUBLIC_OPENAI_API_KEY=your_openai_api_key_here

# Pinata API credentials for IPFS storage
NEXT_PUBLIC_PINATA_API_KEY=your_pinata_api_key_here
NEXT_PUBLIC_PINATA_SECRET_KEY=your_pinata_secret_key_here

# NFT Contract Address on Base
NEXT_PUBLIC_NFT_CONTRACT_ADDRESS=your_nft_contract_address_here

# OnchainKit API Key
NEXT_PUBLIC_ONCHAINKIT_API_KEY=your_onchainkit_api_key_here
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Building for Production

```bash
npm run build
npm start
```

## API Documentation

### AI Text Generation

**Endpoint**: OpenAI Chat Completions API
**Purpose**: Generate poetic journal entries based on mood input
**Request**:
```javascript
{
  model: "gpt-4",
  messages: [{ role: "user", content: prompt }],
  max_tokens: 150,
  temperature: 0.7
}
```

### AI Image Generation

**Endpoint**: OpenAI Images API
**Purpose**: Create unique doodles representing moods
**Request**:
```javascript
{
  model: "dall-e-3",
  prompt: "Create a simple, minimalist doodle...",
  size: "1024x1024",
  quality: "standard"
}
```

### IPFS Storage

**Service**: Pinata
**Purpose**: Store NFT metadata and images immutably
**Endpoints**:
- `POST /pinning/pinFileToIPFS` - Upload files
- `POST /pinning/pinJSONToIPFS` - Upload JSON metadata

### NFT Contract

**Network**: Base
**Standard**: ERC-721
**Function**: `mint(address to, string tokenURI)`

## Smart Contract

The app requires a deployed ERC-721 contract on Base with a `mint` function:

```solidity
function mint(address to, string memory tokenURI) external payable returns (uint256);
```

## User Flows

### Journal Entry Creation & Minting

1. User selects mood from emoji picker
2. AI generates text and doodle
3. User reviews and optionally regenerates
4. User mints as NFT (0.01 ETH fee)
5. NFT metadata stored on IPFS
6. Transaction confirmed on Base

### Social Sharing

1. User selects minted NFT
2. App creates Farcaster Frame
3. User shares to Farcaster feed
4. Other users can view, like, and interact

### Mood Analytics

1. App analyzes user's mood history
2. Displays trends and patterns
3. Shows most frequent moods
4. Provides insights and statistics

## Data Model

### User
```typescript
{
  userId: string
  farcasterId?: string
  walletAddress: string
  journalEntries: JournalEntry[]
}
```

### JournalEntry
```typescript
{
  entryId: string
  userId: string
  moodInput: string
  generatedText: string
  generatedDoodleUrl: string
  timestamp: Date
  nftContractAddress?: string
  tokenId?: string
}
```

## Deployment

### Vercel Deployment

1. Connect your GitHub repository to Vercel
2. Add environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Base MiniApp Configuration

Add to your `app/manifest.json`:
```json
{
  "name": "MoodCanvas NFT",
  "description": "Journal your moods, mint your memories as NFTs",
  "url": "https://your-app.vercel.app",
  "icons": ["https://your-app.vercel.app/icon.png"]
}
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - see LICENSE file for details

## Support

For support, please open an issue on GitHub or contact the development team.

---

Built with ❤️ on Base

