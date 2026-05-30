'use client'

import { useState } from 'react'
import PlatformCard from './PlatformCard'

interface OutputCardsProps {
  results: Record<string, string>
}

export default function OutputCards({ results }: OutputCardsProps) {
  const platforms = [
    { key: 'facebook', name: '臉書', emoji: '👍', color: 'blue' },
    { key: 'instagram', name: 'Instagram', emoji: '📷', color: 'pink' },
    { key: 'threads', name: 'Threads', emoji: '💬', color: 'gray' },
    { key: 'linkedin', name: 'LinkedIn', emoji: '💼', color: 'indigo' },
  ]

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">
        ✨ 生成的文案
      </h2>
      <div className="grid grid-cols-1 gap-6">
        {platforms.map((platform) => (
          <PlatformCard
            key={platform.key}
            platform={platform.name}
            emoji={platform.emoji}
            content={results[platform.key] || ''}
            color={platform.color}
          />
        ))}
      </div>
    </div>
  )
}
