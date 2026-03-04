// src/hooks/useClickerGame.ts
'use client'

import { useAccount, useReadContract, useWriteContract, useWaitForTransactionReceipt } from 'wagmi'
import { base } from 'wagmi/chains'
import { CONTRACT_ADDRESS, CONTRACT_ABI } from '@/lib/contract'

export function useClickerGame() {
  const { address, chainId } = useAccount()
  const isOnBase = chainId === base.id

  // Read: user score
  const {
    data: score,
    refetch: refetchScore,
    isLoading: isScoreLoading,
  } = useReadContract({
    address: CONTRACT_ADDRESS,
    abi: CONTRACT_ABI,
    functionName: 'getScore',
    args: address ? [address] : undefined,
    query: { enabled: !!address && isOnBase },
  })

  // Read: leaderboard top 10
  const {
    data: leaderboardData,
    refetch: refetchLeaderboard,
    isLoading: isLeaderboardLoading,
  } = useReadContract({
    address: CONTRACT_ADDRESS,
    abi: CONTRACT_ABI,
    functionName: 'getTopPlayers',
    args: [BigInt(10)],
    query: { enabled: isOnBase },
  })

  // Write: click()
  const { writeContract, data: txHash, isPending: isClickPending, reset } = useWriteContract()

  const { isLoading: isTxConfirming, isSuccess: isTxSuccess } = useWaitForTransactionReceipt({
    hash: txHash,
    query: {
      enabled: !!txHash,
    },
  })

  // Refetch after confirmed
  if (isTxSuccess) {
    refetchScore()
    refetchLeaderboard()
  }

  const handleClick = () => {
    if (!address || !isOnBase) return
    writeContract({
      address: CONTRACT_ADDRESS,
      abi: CONTRACT_ABI,
      functionName: 'click',
    })
  }

  const leaderboard =
    leaderboardData && leaderboardData[0].length > 0
      ? leaderboardData[0].map((addr, i) => ({
          address: addr,
          score: leaderboardData[1][i],
        }))
      : []

  return {
    address,
    isOnBase,
    score: score ?? BigInt(0),
    isScoreLoading,
    leaderboard,
    isLeaderboardLoading,
    handleClick,
    isClickPending,
    isTxConfirming,
    isTxSuccess,
    txHash,
    reset,
  }
}
