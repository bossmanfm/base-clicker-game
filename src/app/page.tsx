// src/app/page.tsx
'use client'

import { ConnectButton } from '@rainbow-me/rainbowkit'
import { ClickButton } from '@/components/ClickButton'
import { ScoreDisplay } from '@/components/ScoreDisplay'
import { Leaderboard } from '@/components/Leaderboard'

export default function Home() {
  return (
    <main className="relative z-10 min-h-screen flex flex-col items-center">
      {/* Header */}
      <header className="w-full flex items-center justify-between px-6 py-4 border-b border-gray-800/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="flex items-center gap-2">
          {/* Base logo mark */}
          <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white font-black text-sm">
            B
          </div>
          <h1 className="font-black text-lg bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent tracking-tight">
            BaseClicker
          </h1>
        </div>
        <ConnectButton
          chainStatus="icon"
          showBalance={false}
          accountStatus="avatar"
        />
      </header>

      {/* Hero section */}
      <section className="flex flex-col items-center gap-8 pt-16 pb-10 px-4 w-full max-w-lg">
        <div className="text-center space-y-2">
          <h2 className="text-4xl md:text-5xl font-black tracking-tight">
            Click.{' '}
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Earn.
            </span>{' '}
            Win.
          </h2>
          <p className="text-gray-400 text-base">
            Every click is an on-chain transaction on{' '}
            <span className="text-blue-400 font-semibold">Base</span>.
          </p>
        </div>

        {/* Score */}
        <ScoreDisplay />

        {/* Big click button */}
        <div className="py-6 animate-float">
          <ClickButton />
        </div>

        {/* Quick tip */}
        <p className="text-gray-600 text-xs text-center">
          Each click sends a transaction — make sure you have ETH on Base for gas.
        </p>
      </section>

      {/* Divider */}
      <div className="w-full max-w-lg px-4">
        <div className="border-t border-gray-800/50" />
      </div>

      {/* Leaderboard */}
      <section className="w-full max-w-lg px-4 py-10">
        <Leaderboard />
      </section>

      {/* Footer */}
      <footer className="pb-8 text-center text-gray-700 text-xs">
        Built on{' '}
        <a
          href="https://base.org"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 hover:text-blue-400 transition-colors"
        >
          Base
        </a>{' '}
        · chainId 8453
      </footer>
    </main>
  )
}
