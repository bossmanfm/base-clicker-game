// src/components/ScoreDisplay.tsx
'use client'

import { useClickerGame } from '@/hooks/useClickerGame'

export function ScoreDisplay() {
  const { score, isScoreLoading, address, isOnBase } = useClickerGame()

  if (!address) {
    return (
      <div className="text-center">
        <p className="text-gray-400 text-lg">Connect your wallet to see your score</p>
      </div>
    )
  }

  if (!isOnBase) {
    return (
      <div className="text-center">
        <p className="text-orange-400 text-lg font-semibold">⚠️ Switch to Base network</p>
      </div>
    )
  }

  return (
    <div className="text-center space-y-1">
      <p className="text-gray-400 text-sm uppercase tracking-widest">Your Score</p>
      <div className="relative inline-block">
        {isScoreLoading ? (
          <div className="w-32 h-16 bg-gray-700 rounded-xl animate-pulse mx-auto" />
        ) : (
          <p className="text-6xl font-black bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent tabular-nums">
            {score.toLocaleString()}
          </p>
        )}
      </div>
      <p className="text-gray-500 text-xs font-mono truncate max-w-xs mx-auto">
        {address.slice(0, 6)}…{address.slice(-4)}
      </p>
    </div>
  )
}
