'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useAccount, useWriteContract, useWaitForTransactionReceipt } from 'wagmi'
import { NFT_CONTRACT_ADDRESS, MINTING_FEE } from '@/lib/constants'
import { uploadToPinata, uploadMetadataToPinata } from '@/lib/api'
import { NFTMetadata } from '@/types'
import { Loader2, Coins } from 'lucide-react'

// Simple ERC721 ABI for minting
const NFT_CONTRACT_ABI = [
  {
    inputs: [
      { name: 'to', type: 'address' },
      { name: 'tokenURI', type: 'string' }
    ],
    name: 'mint',
    outputs: [{ name: '', type: 'uint256' }],
    stateMutability: 'payable',
    type: 'function'
  }
] as const

interface NFTMintButtonProps {
  imageUrl: string
  text: string
  mood: string
  onMintSuccess?: (tokenId: string, txHash: string) => void
  disabled?: boolean
}

export function NFTMintButton({ imageUrl, text, mood, onMintSuccess, disabled }: NFTMintButtonProps) {
  const { address } = useAccount()
  const [isMinting, setIsMinting] = useState(false)
  const [mintStep, setMintStep] = useState<string>('')

  const { writeContract, data: hash } = useWriteContract()
  const { isLoading: isConfirming, isSuccess: isConfirmed } = useWaitForTransactionReceipt({
    hash,
  })

  const handleMint = async () => {
    if (!address || !imageUrl || !text) return

    setIsMinting(true)
    try {
      // Step 1: Upload image to IPFS
      setMintStep('Uploading image to IPFS...')
      const imageIpfsUrl = await uploadToPinata(imageUrl, true)

      // Step 2: Create and upload metadata
      setMintStep('Creating NFT metadata...')
      const metadata: NFTMetadata = {
        name: `MoodCanvas: ${mood.charAt(0).toUpperCase() + mood.slice(1)}`,
        description: text,
        image: imageIpfsUrl,
        attributes: [
          {
            trait_type: 'Mood',
            value: mood
          },
          {
            trait_type: 'Created',
            value: new Date().toISOString()
          }
        ]
      }

      const metadataIpfsUrl = await uploadMetadataToPinata(metadata)

      // Step 3: Mint NFT
      setMintStep('Minting your NFT...')
      writeContract({
        address: NFT_CONTRACT_ADDRESS as `0x${string}`,
        abi: NFT_CONTRACT_ABI,
        functionName: 'mint',
        args: [address, metadataIpfsUrl],
        value: BigInt(MINTING_FEE) * BigInt(10 ** 18), // Convert ETH to wei
      })

    } catch (error) {
      console.error('Minting failed:', error)
      setMintStep('Minting failed. Please try again.')
      setIsMinting(false)
    }
  }

  // Handle successful transaction
  if (isConfirmed && hash) {
    setIsMinting(false)
    setMintStep('')
    onMintSuccess?.('', hash)
  }

  const isDisabled = disabled || !address || isMinting || isConfirming

  return (
    <motion.div
      className="card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center space-x-2">
          <Coins className="w-5 h-5 text-accent" />
          <span className="font-semibold">Mint as NFT</span>
        </div>

        <p className="text-sm text-subtle">
          Turn your mood journal into a unique NFT on Base blockchain
        </p>

        <div className="bg-bg rounded-lg p-3">
          <p className="text-sm">
            <span className="font-medium">Minting Fee:</span> {MINTING_FEE} ETH
          </p>
        </div>

        {mintStep && (
          <div className="flex items-center justify-center space-x-2 text-sm text-primary">
            {isMinting && <Loader2 className="w-4 h-4 animate-spin" />}
            <span>{mintStep}</span>
          </div>
        )}

        <motion.button
          className={`
            btn btn-primary w-full py-3 text-lg font-semibold
            ${isDisabled ? 'opacity-50 cursor-not-allowed' : ''}
          `}
          onClick={handleMint}
          disabled={isDisabled}
          whileHover={!isDisabled ? { scale: 1.02 } : {}}
          whileTap={!isDisabled ? { scale: 0.98 } : {}}
        >
          {isConfirming ? (
            <div className="flex items-center justify-center space-x-2">
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>Confirming...</span>
            </div>
          ) : isMinting ? (
            <div className="flex items-center justify-center space-x-2">
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>Minting...</span>
            </div>
          ) : (
            'Mint NFT'
          )}
        </motion.button>

        {!address && (
          <p className="text-sm text-red-500">
            Please connect your wallet to mint NFTs
          </p>
        )}
      </div>
    </motion.div>
  )
}

