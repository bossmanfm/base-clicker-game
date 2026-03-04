// src/components/Leaderboard.tsx
'use client'

import { useClickerGame } from '@/hooks/useClickerGame'
import { type Address } from 'viem'

function shortAddr(addr: Address) {
  return `${addr.slice(0, 6)}…${addr.slice(-4)}`
}

const MEDALS = ['🥇', '🥈', '🥉']

export function Leaderboard() {
  const { leaderboard, isLeaderboardLoading, address, isOnBase } = useClickerGame()

  return (
    <div className="w-full max-w-md mx-auto">
      <h2 className="text-center text-lg font-bold uppercase tracking-widest text-gray-300 mb-4">
        🏆 Leaderboard
      </h2>

      <div className="bg-gray-900/60 border border-gray-700/50 rounded-2xl overflow-hidden backdrop-blur-sm">
        {/* Header */}
        <div className="grid grid-cols-12 px-4 py-2 text-xs uppercase tracking-widest text-gray-500 border-b border-gray-700/50">
          <span className="col-span-1">#</span>
          <span className="col-span-7">Player</span>
          <span className="col-span-4 text-right">Score</span>
        </div>

        {/* Rows */}
        {isLeaderboardLoading ? (
          Array.from({ length: 5 }).map((_, i) => (
            <div
              key={i}
              className="grid grid-cols-12 px-4 py-3 border-b border-gray-800/50 animate-pulse"
            >
              <div className="col-span-1 h-4 w-4 bg-gray-700 rounded" />
              <div className="col-span-7 h-4 w-32 bg-gray-700 rounded ml-1" />
              <div className="col-span-4 h-4 w-16 bg-gray-700 rounded ml-auto" />
            </div>
          ))
        ) : leaderboard.length === 0 ? (
          <div className="py-10 text-center text-gray-500 text-sm">
            {isOnBase ? 'No clicks yet. Be the first!' : 'Connect to Base to see rankings'}
          </div>
        ) : (
          leaderboard.map((entry, i) => {
            const isMe = address && entry.address.toLowerCase() === address.toLowerCase()
            return (
              <div
                key={entry.address}
                className={`grid grid-cols-12 items-center px-4 py-3 border-b border-gray-800/30 transition-colors
                  ${isMe ? 'bg-indigo-900/30 border-l-2 border-l-indigo-500' : 'hover:bg-gray-800/30'}`}
              >
                <span className="col-span-1 text-base">
                  {MEDALS[i] ?? <span className="text-gray-500 text-sm font-mono">{i + 1}</span>}
                </span>
                <span
                  className={`col-span-7 font-mono text-sm truncate ${
                    isMe ? 'text-indigo-300 font-bold' : 'text-gray-300'
                  }`}
                >
                  {shortAddr(entry.address)}
                  {isMe && (
                    <span className="ml-2 text-xs text-indigo-400 font-normal">(you)</span>
                  )}
                </span>
                <span className="col-span-4 text-right font-bold tabular-nums text-purple-300">
                  {entry.score.toLocaleString()}
                </span>
              </div>
            )
          })
        )}
      </div>
    </div>
  )
}
