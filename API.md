# MoodCanvas NFT API Documentation

## Overview

MoodCanvas NFT integrates with several external APIs to provide AI-powered journaling, NFT minting, and social sharing capabilities.

## AI Services

### OpenAI GPT-4 (Text Generation)

**Purpose**: Generate personalized journal entries based on user mood input.

**Endpoint**: `https://api.openai.com/v1/chat/completions`

**Request**:
```json
{
  "model": "gpt-4",
  "messages": [
    {
      "role": "system",
      "content": "You are a compassionate AI journal assistant..."
    },
    {
      "role": "user",
      "content": "Generate journal entry for joyful mood..."
    }
  ],
  "max_tokens": 500,
  "temperature": 0.7
}
```

**Response**:
```json
{
  "choices": [
    {
      "message": {
        "content": "Today I'm feeling incredibly joyful..."
      }
    }
  ]
}
```

### OpenAI DALL-E 3 (Image Generation)

**Purpose**: Generate visual doodles representing user moods.

**Endpoint**: `https://api.openai.com/v1/images/generations`

**Request**:
```json
{
  "model": "dall-e-3",
  "prompt": "Create a simple, hand-drawn style doodle...",
  "size": "1024x1024",
  "quality": "standard"
}
```

**Response**:
```json
{
  "data": [
    {
      "url": "https://oaidalleapiprod-scus.blob.core.windows.net/..."
    }
  ]
}
```

## Blockchain Integration

### Base Network

**Purpose**: Mint NFTs and handle blockchain transactions.

**RPC URL**: `https://mainnet.base.org`

**Contract ABI** (ERC-721):
```json
[
  {
    "inputs": [
      {"name": "to", "type": "address"},
      {"name": "tokenId", "type": "uint256"},
      {"name": "tokenURI", "type": "string"}
    ],
    "name": "mint",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  }
]
```

## Decentralized Storage

### Pinata/IPFS

**Purpose**: Store NFT metadata and images immutably.

**Upload Endpoint**: `https://api.pinata.cloud/pinning/pinFileToIPFS`

**Headers**:
```
Authorization: Bearer {PINATA_JWT}
Content-Type: multipart/form-data
```

**Metadata Upload**:
```json
{
  "name": "MoodCanvas: Joyful Journal Entry",
  "description": "AI-generated journal entry for joyful mood",
  "image": "ipfs://Qm...",
  "attributes": [
    {
      "trait_type": "Mood",
      "value": "Joyful"
    },
    {
      "trait_type": "Date Created",
      "value": "2024-01-15"
    }
  ]
}
```

## Social Integration

### Farcaster Frames

**Purpose**: Enable social sharing and interaction.

**Frame Metadata**:
```html
<meta property="fc:frame" content="vNext" />
<meta property="fc:frame:image" content="{image_url}" />
<meta property="fc:frame:post_url" content="{callback_url}" />
<meta property="fc:frame:button:1" content="❤️ Like" />
<meta property="fc:frame:button:2" content="View Full Entry" />
```

**Frame Actions**:
- `view_entry`: Display journal entry
- `like`: Like the entry
- `create_new`: Navigate to create new entry
- `view_full`: Show complete journal text

## Data Models

### User
```typescript
interface User {
  userId: string
  farcasterId?: string
  walletAddress?: string
  createdAt: Date
  updatedAt: Date
}
```

### JournalEntry
```typescript
interface JournalEntry {
  entryId: string
  userId: string
  moodInput: MoodType
  generatedText: string
  generatedDoodleUrl?: string
  timestamp: Date
  nftContractAddress?: string
  tokenId?: string
  transactionHash?: string
  isMinted: boolean
}
```

### NFT Metadata
```typescript
interface NFTMetadata {
  name: string
  description: string
  image: string
  attributes: NFTAttribute[]
  external_url?: string
}
```

## Error Handling

### AI Service Errors
- **Rate Limiting**: Implement exponential backoff
- **Content Filtering**: Handle OpenAI content policy violations
- **Network Errors**: Retry with fallback responses

### Blockchain Errors
- **Insufficient Funds**: Check balance before minting
- **Transaction Failures**: Provide clear error messages
- **Network Congestion**: Show estimated wait times

### Storage Errors
- **Upload Failures**: Retry with different gateway
- **IPFS Pinning**: Monitor pin status
- **Metadata Validation**: Ensure required fields present

## Rate Limiting

### OpenAI API
- **RPM**: 60 requests per minute (free tier)
- **TPM**: 150,000 tokens per minute
- **RPD**: 200 requests per day

### Pinata API
- **Free Tier**: 1GB storage, 75GB bandwidth
- **Rate Limits**: Vary by endpoint

## Security Considerations

### API Keys
- Store in environment variables
- Rotate regularly
- Use restricted permissions

### User Data
- Encrypt sensitive information
- Implement proper access controls
- Follow data minimization principles

### Smart Contracts
- Audit contract code
- Use established ERC standards
- Implement access controls

## Monitoring & Analytics

### Performance Metrics
- AI generation response times
- NFT minting success rates
- User engagement metrics

### Error Tracking
- API failure rates
- User-reported issues
- Blockchain transaction failures

### Usage Analytics
- Mood distribution trends
- Feature adoption rates
- Social sharing metrics

