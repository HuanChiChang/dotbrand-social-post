'use client'

import { useState } from 'react'
import InputForm from '@/components/InputForm'
import OutputCards from '@/components/OutputCards'
import LoadingSpinner from '@/components/LoadingSpinner'

export default function Home() {
  const [loading, setLoading] = useState(false)
  const [results, setResults] = useState<Record<string, string> | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleGenerate = async (formData: {
    activityText: string
    imageInfo?: string
    videoInfo?: string
  }) => {
    setLoading(true)
    setError(null)
    setResults(null)

    try {
      const response = await fetch('/api/generate-posts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (!response.ok) {
        throw new Error('Failed to generate posts')
      }

      const data = await response.json()
      setResults(data.posts)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <header className="text-center mb-10">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          🚀 Dotbrand 社群發文編輯器
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          在同一個頁面輸入活動內容，直接生成四個平台的最佳化文案。無需跳轉、無需多頁操作。
        </p>
      </header>

      <div className="max-w-5xl mx-auto space-y-10">
        <InputForm onSubmit={handleGenerate} disabled={loading} />

        <section className="bg-white rounded-lg shadow-md p-6">
          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
              {error}
            </div>
          )}
          {loading && <LoadingSpinner />}
          {results && <OutputCards results={results} />}
          {!loading && !results && !error && (
            <div className="text-center py-12">
              <p className="text-gray-600">
                輸入活動文字後，點擊「✨ 生成文案」，即可在同一頁面看到四種平台文案並直接複製。
              </p>
            </div>
          )}
        </section>
      </div>
    </div>
  )
}
