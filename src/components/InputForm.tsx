'use client'

import { useState } from 'react'

interface InputFormProps {
  onSubmit: (data: {
    activityText: string
    imageInfo?: string
    videoInfo?: string
  }) => void
  disabled: boolean
}

export default function InputForm({ onSubmit, disabled }: InputFormProps) {
  const [activityText, setActivityText] = useState('')
  const [imageInfo, setImageInfo] = useState('')
  const [videoInfo, setVideoInfo] = useState('')

  const sampleText = `新品上市！\n\n我們將於 6/20 舉辦「夏日輕旅市集」，現場有限量贈品、品牌快閃體驗、專屬折扣。歡迎粉絲一起來打卡、分享、預約體驗。`

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit({
      activityText,
      imageInfo: imageInfo || undefined,
      videoInfo: videoInfo || undefined,
    })
  }

  const handleUseExample = () => {
    setActivityText(sampleText)
    setImageInfo('3 張時尚新品展示圖')
    setVideoInfo('30 秒新品開箱短片')
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-lg shadow-lg p-8"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">活動資訊</h2>
          <p className="text-sm text-gray-500">
            直接輸入活動內容，即可在同一頁生成四個平台的最佳化文案。
          </p>
        </div>
        <button
          type="button"
          onClick={handleUseExample}
          className="inline-flex items-center justify-center rounded-lg border border-gray-200 bg-gray-50 px-4 py-2 text-sm font-semibold text-gray-700 transition hover:bg-gray-100"
          disabled={disabled}
        >
          載入範例
        </button>
      </div>

      <div className="space-y-6">
        <div>
          <label htmlFor="activityText" className="block text-sm font-semibold text-gray-700 mb-2">
            活動文字 <span className="text-red-500">*</span>
          </label>
          <textarea
            id="activityText"
            value={activityText}
            onChange={(e) => setActivityText(e.target.value)}
            placeholder="輸入活動的詳細文字描述..."
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            rows={6}
            disabled={disabled}
            required
          />
          <p className="text-xs text-gray-500 mt-1">
            字數：{activityText.length}
          </p>
        </div>

        <div>
          <label htmlFor="imageInfo" className="block text-sm font-semibold text-gray-700 mb-2">
            圖片資訊 <span className="text-gray-400">(選填)</span>
          </label>
          <input
            id="imageInfo"
            type="text"
            value={imageInfo}
            onChange={(e) => setImageInfo(e.target.value)}
            placeholder="如：3 張高品質商品照片、節日裝飾..."
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            disabled={disabled}
          />
        </div>

        <div>
          <label htmlFor="videoInfo" className="block text-sm font-semibold text-gray-700 mb-2">
            影片資訊 <span className="text-gray-400">(選填)</span>
          </label>
          <input
            id="videoInfo"
            type="text"
            value={videoInfo}
            onChange={(e) => setVideoInfo(e.target.value)}
            placeholder="如：60 秒產品展示影片、現場直播..."
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            disabled={disabled}
          />
        </div>

        <button
          type="submit"
          disabled={disabled || !activityText.trim()}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-bold py-3 px-4 rounded-lg transition-colors duration-200"
        >
          {disabled ? '生成中...' : '✨ 生成文案'}
        </button>
      </div>
    </form>
  )
}
