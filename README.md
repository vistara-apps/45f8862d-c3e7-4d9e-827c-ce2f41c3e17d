# MoodCanvas NFT

**Journal your moods, mint your memories as NFTs**

A Base Wallet MiniApp that generates AI-assisted journal pages with text and doodles from daily mood inputs, allowing users to mint and trade them as NFTs.

## 🌟 Features

### Core Features
- **AI-Powered Journal Entry Generation**: Input your mood and get personalized journal entries with AI-generated text
- **Visual Mood Art**: Each entry includes a unique AI-generated doodle representing your emotional state
- **NFT Minting**: Mint your journal entries as NFTs on the Base blockchain
- **Mood Pattern Analysis**: Track and analyze your emotional patterns over time
- **Social Sharing**: Share your mood art on Farcaster via Frames
- **Personal Gallery**: View your collection of mood art and NFTs

### Technical Features
- **Base MiniApp**: Optimized for Base Wallet integration
- **Farcaster Frames**: Social sharing with interactive frames
- **IPFS Storage**: Decentralized storage for NFT metadata and images
- **AI Integration**: OpenAI GPT-4 for text generation and DALL-E for images
- **Responsive Design**: Mobile-first design with modern UI

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn
- Base Wallet
- Farcaster account

### Installation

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

   Fill in your API keys and configuration:
   ```env
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   OPENAI_API_KEY=your_openai_api_key_here
   NEXT_PUBLIC_BASE_RPC_URL=https://mainnet.base.org
   NEXT_PUBLIC_PINATA_API_KEY=your_pinata_api_key_here
   NEXT_PUBLIC_PINATA_SECRET_KEY=your_pinata_secret_key_here
   PINATA_JWT=your_pinata_jwt_here
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🏗️ Architecture

### Tech Stack
- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS
- **Blockchain**: Base (Ethereum L2), viem, wagmi
- **Storage**: IPFS (Pinata), Local Storage (demo)
- **AI**: OpenAI GPT-4, DALL-E 3
- **Social**: Farcaster Frames SDK

### Project Structure
```
moodcanvas-nft/
├── app/                    # Next.js app directory
│   ├── layout.tsx         # Root layout
│   ├── page.tsx          # Home page
│   ├── journal/          # Journal page
│   ├── insights/         # Analytics page
│   ├── gallery/          # NFT gallery page
│   └── globals.css       # Global styles
├── components/            # React components
│   └── ui/               # UI components
├── lib/                  # Utility libraries
│   ├── ai/               # AI service integrations
│   ├── blockchain/       # Blockchain interactions
│   ├── storage/          # Data storage services
│   ├── farcaster/        # Farcaster integrations
│   ├── types.ts          # TypeScript types
│   └── database.ts       # Data management
├── public/               # Static assets
└── README.md
```

## 🎨 Design System

### Colors
- **Primary**: `hsl(240 85% 60%)` - Blue
- **Accent**: `hsl(36 95% 55%)` - Orange
- **Background**: `hsl(220 20% 98%)` - Light gray
- **Surface**: `hsl(0 0% 100%)` - White
- **Text**: `hsl(220 15% 25%)` - Dark gray
- **Subtle**: `hsl(220 20% 85%)` - Medium gray

### Typography
- **Display**: `text-3xl font-bold`
- **Heading**: `text-xl font-semibold`
- **Body**: `text-base leading-7`
- **Caption**: `text-sm text-subtle`

### Components
- `AppShell`: Main app layout with navigation
- `MoodInputPicker`: Mood selection interface
- `AIDoodleDisplay`: AI-generated image display
- `NFTMintButton`: NFT minting interface
- `SocialShareFrame`: Farcaster sharing component
- `StatCard`: Analytics display cards

## 🔧 API Integrations

### AI Services
- **OpenAI GPT-4**: Journal text generation
- **DALL-E 3**: Mood doodle generation

### Blockchain
- **Base Network**: NFT minting and transactions
- **ERC-721**: NFT standard implementation

### Storage
- **Pinata/IPFS**: Decentralized metadata and image storage

### Social
- **Farcaster Frames**: Interactive social sharing

## 📱 User Flow

1. **Mood Selection**: User selects their current mood from emoji-based picker
2. **AI Generation**: App generates personalized journal text and doodle
3. **Review & Edit**: User reviews the generated content
4. **NFT Minting** (Optional): User can mint the entry as an NFT on Base
5. **Social Sharing** (Optional): Share on Farcaster via Frames
6. **Gallery**: View collection in personal gallery
7. **Insights**: Analyze mood patterns over time

## 🚀 Deployment

### Base MiniApp Deployment
1. Deploy to Vercel/Netlify with Base MiniApp configuration
2. Set up environment variables in production
3. Configure Base Wallet integration
4. Test Farcaster Frame functionality

### Environment Setup
```env
NEXT_PUBLIC_APP_URL=https://your-app-url.com
OPENAI_API_KEY=your_production_openai_key
NEXT_PUBLIC_BASE_RPC_URL=https://mainnet.base.org
NEXT_PUBLIC_PINATA_API_KEY=your_production_pinata_key
NEXT_PUBLIC_PINATA_SECRET_KEY=your_production_pinata_secret
PINATA_JWT=your_production_pinata_jwt
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Built for the Base ecosystem
- Powered by OpenAI's AI models
- Integrated with Farcaster for social features
- Uses Pinata for decentralized storage

---

**Made with ❤️ for the Base community**

