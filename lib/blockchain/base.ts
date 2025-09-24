import { createPublicClient, createWalletClient, http, parseEther, formatEther } from 'viem'
import { base } from 'viem/chains'
import { privateKeyToAccount } from 'viem/accounts'

// Base chain configuration
const baseClient = createPublicClient({
  chain: base,
  transport: http(process.env.NEXT_PUBLIC_BASE_RPC_URL || 'https://mainnet.base.org'),
})

// Simple ERC721 ABI for minting
const ERC721_ABI = [
  {
    inputs: [
      { name: 'to', type: 'address' },
      { name: 'tokenId', type: 'uint256' },
      { name: 'tokenURI', type: 'string' },
    ],
    name: 'mint',
    outputs: [],
    stateMutability: 'nonpayable',
    type: 'function',
  },
  {
    inputs: [{ name: 'tokenId', type: 'uint256' }],
    name: 'tokenURI',
    outputs: [{ name: '', type: 'string' }],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [],
    name: 'totalSupply',
    outputs: [{ name: '', type: 'uint256' }],
    stateMutability: 'view',
    type: 'function',
  },
] as const

export class BaseService {
  private static walletClient: any = null

  static initializeWallet(privateKey?: string) {
    if (privateKey) {
      const account = privateKeyToAccount(privateKey as `0x${string}`)
      this.walletClient = createWalletClient({
        account,
        chain: base,
        transport: http(process.env.NEXT_PUBLIC_BASE_RPC_URL || 'https://mainnet.base.org'),
      })
    }
  }

  static async getBalance(address: `0x${string}`): Promise<string> {
    try {
      const balance = await baseClient.getBalance({ address })
      return formatEther(balance)
    } catch (error) {
      console.error('Error getting balance:', error)
      return '0'
    }
  }

  static async mintNFT(
    contractAddress: `0x${string}`,
    to: `0x${string}`,
    tokenId: bigint,
    tokenURI: string
  ): Promise<{ hash: string; success: boolean }> {
    try {
      if (!this.walletClient) {
        throw new Error('Wallet not initialized')
      }

      const hash = await this.walletClient.writeContract({
        address: contractAddress,
        abi: ERC721_ABI,
        functionName: 'mint',
        args: [to, tokenId, tokenURI],
      })

      // Wait for transaction confirmation
      await baseClient.waitForTransactionReceipt({ hash })

      return { hash, success: true }
    } catch (error) {
      console.error('Error minting NFT:', error)
      return { hash: '', success: false }
    }
  }

  static async getTokenURI(
    contractAddress: `0x${string}`,
    tokenId: bigint
  ): Promise<string> {
    try {
      const tokenURI = await baseClient.readContract({
        address: contractAddress,
        abi: ERC721_ABI,
        functionName: 'tokenURI',
        args: [tokenId],
      })
      return tokenURI as string
    } catch (error) {
      console.error('Error getting token URI:', error)
      return ''
    }
  }

  static async getTotalSupply(contractAddress: `0x${string}`): Promise<bigint> {
    try {
      const totalSupply = await baseClient.readContract({
        address: contractAddress,
        abi: ERC721_ABI,
        functionName: 'totalSupply',
        args: [],
      })
      return totalSupply as bigint
    } catch (error) {
      console.error('Error getting total supply:', error)
      return 0n
    }
  }

  static async estimateMintCost(): Promise<string> {
    // Estimate gas cost for minting (rough estimate)
    // In production, you'd use eth_estimateGas
    return '0.001' // ETH
  }

  static getExplorerUrl(txHash: string): string {
    return `https://basescan.org/tx/${txHash}`
  }

  static getContractUrl(contractAddress: string): string {
    return `https://basescan.org/address/${contractAddress}`
  }
}

