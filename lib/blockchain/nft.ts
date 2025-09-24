import { JournalEntry } from '../types'
import { BaseService } from './base'
import { MetadataService } from '../storage/metadata'
import { PinataService } from '../storage/pinata'

export class NFTService {
  public static contractAddress: `0x${string}` = '0x0000000000000000000000000000000000000000' // Replace with actual contract

  static setContractAddress(address: string) {
    this.contractAddress = address as `0x${string}`
  }

  static async mintJournalEntry(
    entry: JournalEntry,
    recipientAddress: `0x${string}`
  ): Promise<{
    success: boolean
    tokenId?: string
    transactionHash?: string
    error?: string
  }> {
    try {
      // Generate metadata
      const metadata = MetadataService.generateNFTMetadata(entry)

      // Upload metadata to IPFS
      const metadataUrl = await PinataService.uploadMetadata(metadata)

      // Generate token ID (simple increment, in production use a better method)
      const tokenId = Date.now().toString()

      // Mint NFT
      const result = await BaseService.mintNFT(
        this.contractAddress,
        recipientAddress,
        BigInt(tokenId),
        metadataUrl
      )

      if (result.success) {
        return {
          success: true,
          tokenId,
          transactionHash: result.hash,
        }
      } else {
        return {
          success: false,
          error: 'Minting transaction failed',
        }
      }
    } catch (error) {
      console.error('Error minting NFT:', error)
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error occurred',
      }
    }
  }

  static async getNFTMetadata(tokenId: string): Promise<any> {
    try {
      const tokenURI = await BaseService.getTokenURI(this.contractAddress, BigInt(tokenId))
      if (!tokenURI) return null

      // If it's an IPFS URL, fetch the metadata
      if (tokenURI.startsWith('ipfs://')) {
        const ipfsHash = tokenURI.replace('ipfs://', '')
        const response = await fetch(PinataService.getGatewayUrl(ipfsHash))
        return await response.json()
      }

      // Otherwise, assume it's a direct URL
      const response = await fetch(tokenURI)
      return await response.json()
    } catch (error) {
      console.error('Error fetching NFT metadata:', error)
      return null
    }
  }

  static getOpenSeaUrl(tokenId: string): string {
    return `https://opensea.io/assets/base/${this.contractAddress}/${tokenId}`
  }

  static getBaseScanUrl(tokenId: string): string {
    return `https://basescan.org/token/${this.contractAddress}?a=${tokenId}`
  }
}

