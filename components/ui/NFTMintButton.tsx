'use client'

import { useState } from 'react'
import { Loader2, Coins, ExternalLink } from 'lucide-react'

interface NFTMintButtonProps {
  onMint: () => Promise<{ success: boolean; error?: string; txHash?: string }>
  isMinted?: boolean
  tokenId?: string
  disabled?: boolean
  cost?: string
}

export default function NFTMintButton({
  onMint,
  isMinted = false,
  tokenId,
  disabled = false,
  cost = '0.001'
}: NFTMintButtonProps) {
  const [isMinting, setIsMinting] = useState(false)
  const [mintResult, setMintResult] = useState<{
    success?: boolean
    error?: string
    txHash?: string
  } | null>(null)

  const handleMint = async () => {
    if (isMinted || disabled) return

    setIsMinting(true)
    setMintResult(null)

    try {
      const result = await onMint()
      setMintResult(result)
    } catch (error) {
      setMintResult({
        success: false,
        error: error instanceof Error ? error.message : 'Minting failed'
      })
    } finally {
      setIsMinting(false)
    }
  }

  if (isMinted) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <div className="text-green-600 mr-3">✅</div>
            <div>
              <p className="text-green-800 font-medium">Minted as NFT!</p>
              {tokenId && (
                <p className="text-green-600 text-sm">Token ID: {tokenId}</p>
              )}
            </div>
          </div>
          {mintResult?.txHash && (
            <a
              href={`https://basescan.org/tx/${mintResult.txHash}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-green-600 hover:text-green-800"
            >
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      <button
        onClick={handleMint}
        disabled={disabled || isMinting}
        className={`w-full flex items-center justify-center px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
          disabled
            ? 'bg-subtle text-text cursor-not-allowed opacity-50'
            : 'bg-primary text-white hover:bg-primary/90 shadow-md hover:shadow-lg'
        }`}
      >
        {isMinting ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin mr-2" />
            Minting NFT...
          </>
        ) : (
          <>
            <Coins className="w-5 h-5 mr-2" />
            Mint as NFT ({cost} ETH)
          </>
        )}
      </button>

      {mintResult?.error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-3">
          <p className="text-red-800 text-sm">{mintResult.error}</p>
        </div>
      )}

      {mintResult?.success && mintResult.txHash && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-800 font-medium">Transaction submitted!</p>
              <p className="text-blue-600 text-sm">View on BaseScan</p>
            </div>
            <a
              href={`https://basescan.org/tx/${mintResult.txHash}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:text-blue-800"
            >
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}

      {!disabled && (
        <p className="text-caption text-subtle text-center">
          Minting fee covers gas costs on Base network
        </p>
      )}
    </div>
  )
}

