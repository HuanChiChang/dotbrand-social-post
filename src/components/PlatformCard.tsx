'use client'

import { useState } from 'react'

interface PlatformCardProps {
  platform: string
  emoji: string
  content: string
  color: string
}

export default function PlatformCard({
  platform,
  emoji,
  content,
  color,
}: PlatformCardProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(content)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy:', err)
    }
  }

  const colorClasses: Record<string, string> = {
    blue: 'bg-blue-50 border-blue-200 hover:bg-blue-100',
    pink: 'bg-pink-50 border-pink-200 hover:bg-pink-100',
    gray: 'bg-gray-50 border-gray-200 hover:bg-gray-100',
    indigo: 'bg-indigo-50 border-indigo-200 hover:bg-indigo-100',
  }

  return (
    <div
      className={`rounded-lg border-2 p-6 transition-all duration-200 ${
        colorClasses[color] || colorClasses.blue
      }`}
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-bold text-gray-900">
          {emoji} {platform}
        </h3>
        <button
          onClick={handleCopy}
          className={`px-4 py-2 rounded-lg font-semibold transition-all ${
            copied
              ? 'bg-green-500 text-white'
              : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
          }`}
        >
          {copied ? '✓ 已複製' : '📋 複製'}
        </button>
      </div>

      <div className="bg-white rounded-lg p-4 border border-gray-200">
        <p className="text-gray-800 whitespace-pre-wrap leading-relaxed">
          {content}
        </p>
        <p className="text-xs text-gray-500 mt-3">
          字數：{content.length}
        </p>
      </div>
    </div>
  )
}
