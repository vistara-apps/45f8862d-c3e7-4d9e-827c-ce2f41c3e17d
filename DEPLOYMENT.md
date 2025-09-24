# MoodCanvas NFT Deployment Guide

## Overview

This guide covers deploying MoodCanvas NFT as a production-ready Base MiniApp with all necessary integrations.

## Prerequisites

### Accounts & API Keys
- **OpenAI**: API key for GPT-4 and DALL-E
- **Pinata**: IPFS storage service account
- **Base Network**: Test ETH for deployment
- **Vercel/Netlify**: Hosting platform
- **Farcaster**: Developer account for Frames

### Smart Contract
- Deploy ERC-721 NFT contract on Base
- Configure contract address in environment
- Set up royalty fees and metadata

## Environment Configuration

### Production Environment Variables
```env
# App Configuration
NEXT_PUBLIC_APP_URL=https://moodcanvas-nft.vercel.app

# OpenAI API
OPENAI_API_KEY=sk-proj-...

# Base Blockchain
NEXT_PUBLIC_BASE_RPC_URL=https://mainnet.base.org
NEXT_PUBLIC_NFT_CONTRACT_ADDRESS=0x1234567890123456789012345678901234567890

# Pinata (IPFS)
NEXT_PUBLIC_PINATA_API_KEY=12345678-abcd-1234-5678-123456789012
NEXT_PUBLIC_PINATA_SECRET_KEY=12345678-abcd-1234-5678-12345678901234567890123456789012
PINATA_JWT=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# Farcaster
NEXT_PUBLIC_FARCASTER_APP_FID=12345

# Contract Configuration
CONTRACT_FEE_RECIPIENT=0x1234567890123456789012345678901234567890
```

## Smart Contract Deployment

### 1. Contract Setup
```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract MoodCanvasNFT is ERC721, Ownable {
    uint256 private _nextTokenId;

    constructor()
        ERC721("MoodCanvas NFT", "MCNFT")
        Ownable(msg.sender)
    {}

    function mint(address to, uint256 tokenId, string memory tokenURI) external onlyOwner {
        _mint(to, tokenId);
        _setTokenURI(tokenId, tokenURI);
    }

    function _baseURI() internal pure override returns (string memory) {
        return "ipfs://";
    }
}
```

### 2. Deployment Script
```javascript
// scripts/deploy.js
const { ethers } = require('hardhat')

async function main() {
  const MoodCanvasNFT = await ethers.getContractFactory('MoodCanvasNFT')
  const contract = await MoodCanvasNFT.deploy()

  await contract.waitForDeployment()
  console.log('Contract deployed to:', await contract.getAddress())
}

main()
```

### 3. Base Network Deployment
```bash
# Install dependencies
npm install --save-dev hardhat @nomiclabs/hardhat-ethers ethers

# Configure Hardhat for Base
# hardhat.config.js
require('@nomiclabs/hardhat-ethers')

module.exports = {
  solidity: '0.8.19',
  networks: {
    base: {
      url: 'https://mainnet.base.org',
      accounts: [process.env.PRIVATE_KEY]
    }
  }
}

# Deploy
npx hardhat run scripts/deploy.js --network base
```

## Hosting Platform Setup

### Vercel Deployment

1. **Connect Repository**
   ```bash
   # Install Vercel CLI
   npm i -g vercel

   # Login and connect
   vercel login
   vercel link
   ```

2. **Configure Build Settings**
   ```json
   // vercel.json
   {
     "buildCommand": "npm run build",
     "outputDirectory": ".next",
     "framework": "nextjs",
     "regions": ["iad1"]
   }
   ```

3. **Environment Variables**
   ```bash
   vercel env add NEXT_PUBLIC_APP_URL
   vercel env add OPENAI_API_KEY
   # Add all required environment variables
   ```

4. **Deploy**
   ```bash
   vercel --prod
   ```

### Netlify Deployment

1. **Build Configuration**
   ```toml
   # netlify.toml
   [build]
     command = "npm run build"
     publish = ".next"

   [build.environment]
     NODE_VERSION = "18"

   [[redirects]]
     from = "/api/*"
     to = "/.netlify/functions/:splat"
     status = 200
   ```

2. **Environment Variables**
   Set in Netlify dashboard under Site Settings > Environment Variables

## Base MiniApp Configuration

### 1. MiniApp Manifest
```json
// public/manifest.json
{
  "name": "MoodCanvas NFT",
  "short_name": "MoodCanvas",
  "description": "Journal your moods, mint your memories as NFTs",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#faf7f5",
  "theme_color": "#3b82f6",
  "icons": [
    {
      "src": "/icon-192.png",
      "sizes": "192x192",
      "type": "image/png"
    },
    {
      "src": "/icon-512.png",
      "sizes": "512x512",
      "type": "image/png"
    }
  ],
  "categories": ["lifestyle", "productivity"],
  "lang": "en-US"
}
```

### 2. Base Wallet Integration
```typescript
// lib/blockchain/wallet.ts
import { createWalletClient, custom } from 'viem'
import { base } from 'viem/chains'

export function connectBaseWallet() {
  if (typeof window === 'undefined') return null

  // Check if Base Wallet is available
  if (window.ethereum?.isBase) {
    return createWalletClient({
      chain: base,
      transport: custom(window.ethereum)
    })
  }

  return null
}
```

## Farcaster Frame Setup

### 1. Frame Validation
```typescript
// app/api/frame/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { FrameService } from '@/lib/farcaster/frames'

export async function POST(request: NextRequest) {
  const frameData = FrameService.parseFrameData(request)

  if (!frameData) {
    return NextResponse.json({ error: 'Invalid frame data' }, { status: 400 })
  }

  // Process frame action
  const response = await FrameService.handleFrameAction(frameData, frameData.buttonIndex)

  return new NextResponse(
    FrameService.generateFrameHtml(
      response.imageUrl,
      response.title,
      response.buttons.map(b => ({ text: b.text, action: b.action }))
    ),
    {
      headers: {
        'Content-Type': 'text/html',
      },
    }
  )
}
```

### 2. Frame URL Structure
```
https://your-app.com/frame/{entryId}
```

## Database Setup

### Production Database Options

#### Option 1: Supabase
```sql
-- Create tables
CREATE TABLE users (
  user_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  farcaster_id TEXT UNIQUE,
  wallet_address TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE journal_entries (
  entry_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(user_id),
  mood_input TEXT NOT NULL,
  generated_text TEXT NOT NULL,
  generated_doodle_url TEXT,
  timestamp TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  nft_contract_address TEXT,
  token_id TEXT,
  transaction_hash TEXT,
  is_minted BOOLEAN DEFAULT FALSE
);
```

#### Option 2: PlanetScale
```sql
-- PlanetScale schema
CREATE TABLE users (
  user_id VARCHAR(36) PRIMARY KEY,
  farcaster_id VARCHAR(255) UNIQUE,
  wallet_address VARCHAR(42),
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE journal_entries (
  entry_id VARCHAR(36) PRIMARY KEY,
  user_id VARCHAR(36) NOT NULL,
  mood_input VARCHAR(50) NOT NULL,
  generated_text TEXT NOT NULL,
  generated_doodle_url TEXT,
  timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
  nft_contract_address VARCHAR(42),
  token_id VARCHAR(255),
  transaction_hash VARCHAR(66),
  is_minted BOOLEAN DEFAULT FALSE,
  FOREIGN KEY (user_id) REFERENCES users(user_id)
);
```

## Monitoring & Analytics

### Error Tracking
```typescript
// lib/error-tracking.ts
import * as Sentry from '@sentry/nextjs'

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  tracesSampleRate: 1.0,
})

export function captureError(error: Error, context?: any) {
  Sentry.captureException(error, { extra: context })
}
```

### Performance Monitoring
```typescript
// lib/performance.ts
export function trackEvent(event: string, properties?: Record<string, any>) {
  // Implement analytics tracking (e.g., Mixpanel, PostHog)
  console.log('Track:', event, properties)
}

export function trackTiming(name: string, duration: number) {
  // Track performance metrics
  console.log('Timing:', name, duration)
}
```

## Security Checklist

### Pre-Deployment
- [ ] API keys properly configured and restricted
- [ ] Environment variables not committed to git
- [ ] Smart contract audited
- [ ] Input validation implemented
- [ ] Rate limiting configured
- [ ] HTTPS enabled
- [ ] CORS properly configured

### Post-Deployment
- [ ] Test all user flows
- [ ] Verify NFT minting works
- [ ] Test Farcaster Frame integration
- [ ] Check IPFS storage functionality
- [ ] Validate AI service integrations
- [ ] Test on mobile devices
- [ ] Verify Base Wallet compatibility

## Scaling Considerations

### Performance Optimization
- Implement caching for AI responses
- Use CDN for static assets
- Optimize images and metadata
- Implement lazy loading

### Cost Management
- Monitor OpenAI API usage
- Set up alerts for high gas fees
- Optimize IPFS storage usage
- Implement rate limiting

### Backup & Recovery
- Regular database backups
- IPFS content pinning strategy
- Smart contract upgradeability
- User data export functionality

## Troubleshooting

### Common Issues

#### AI Generation Failures
- Check OpenAI API key validity
- Verify rate limits not exceeded
- Implement fallback responses

#### NFT Minting Issues
- Verify contract deployment
- Check wallet balance
- Validate network connectivity

#### Frame Loading Problems
- Confirm frame metadata format
- Test frame validation
- Check Farcaster API status

#### Storage Upload Errors
- Verify Pinata credentials
- Check file size limits
- Implement retry logic

## Support & Maintenance

### Regular Tasks
- Monitor API usage and costs
- Update dependencies regularly
- Backup user data
- Review error logs

### User Support
- Provide clear error messages
- Offer fallback options
- Document known issues
- Create user guides

---

## Deployment Checklist

- [ ] Environment variables configured
- [ ] Smart contract deployed
- [ ] Database schema created
- [ ] API keys set up
- [ ] Domain configured
- [ ] SSL certificate active
- [ ] Base MiniApp manifest updated
- [ ] Farcaster Frame tested
- [ ] Mobile responsiveness verified
- [ ] Performance optimized
- [ ] Error handling implemented
- [ ] Monitoring set up
- [ ] Backup strategy in place
- [ ] Documentation updated

