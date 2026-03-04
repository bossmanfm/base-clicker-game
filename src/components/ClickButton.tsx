// src/components/ClickButton.tsx
'use client'

import { useState } from 'react'
import { useClickerGame } from '@/hooks/useClickerGame'

interface ClickButtonProps {
  onSuccess?: () => void
}

export function ClickButton({ onSuccess }: ClickButtonProps) {
  const { handleClick, isClickPending, isTxConfirming, address, isOnBase } = useClickerGame()
  const [isAnimating, setIsAnimating] = useState(false)
  const [particles, setParticles] = useState<{ id: number; x: number; y: number }[]>([])
  let particleId = 0

  const isLoading = isClickPending || isTxConfirming
  const disabled = !address || !isOnBase || isLoading

  const spawnParticles = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const newParticles = Array.from({ length: 8 }, () => ({
      id: ++particleId,
      x,
      y,
    }))
    setParticles((prev) => [...prev, ...newParticles])
    setTimeout(() => setParticles((prev) => prev.filter((p) => !newParticles.includes(p))), 600)
  }

  const onClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (disabled) return
    setIsAnimating(true)
    spawnParticles(e)
    setTimeout(() => setIsAnimating(false), 150)
    handleClick()
    onSuccess?.()
  }

  const label = isClickPending
    ? '⏳ Confirming...'
    : isTxConfirming
    ? '⛏️ Mining...'
    : '👆 CLICK'

  return (
    <div className="relative flex items-center justify-center">
      {/* Glow ring */}
      <div
        className={`absolute inset-0 rounded-full blur-2xl transition-opacity duration-300 ${
          disabled ? 'opacity-0' : 'opacity-60'
        }`}
        style={{ background: 'radial-gradient(circle, #6366f1 0%, #8b5cf6 60%, transparent 100%)' }}
      />

      {/* Particles */}
      {particles.map((p) => (
        <span
          key={p.id}
          className="pointer-events-none absolute text-yellow-300 text-lg animate-ping"
          style={{ left: p.x - 8, top: p.y - 8, animationDuration: '0.6s' }}
        >
          ✦
        </span>
      ))}

      <button
        onClick={onClick}
        disabled={disabled}
        className={`
          relative z-10 w-52 h-52 rounded-full font-bold text-2xl tracking-wider
          transition-all duration-150 select-none
          border-4 border-indigo-400/50
          ${isAnimating ? 'scale-90' : 'scale-100 hover:scale-105'}
          ${
            disabled
              ? 'bg-gray-700 text-gray-500 cursor-not-allowed border-gray-600'
              : 'bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 text-white cursor-pointer shadow-[0_0_40px_rgba(99,102,241,0.6)] hover:shadow-[0_0_60px_rgba(139,92,246,0.8)]'
          }
        `}
      >
        <span className="drop-shadow-lg">{label}</span>
      </button>
    </div>
  )
}
