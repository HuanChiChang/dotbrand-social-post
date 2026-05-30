'use client'

export default function LoadingSpinner() {
  return (
    <div className="flex justify-center items-center py-12">
      <div className="space-y-4">
        <div className="flex justify-center">
          <div className="inline-flex space-x-2">
            <div className="w-3 h-3 bg-blue-500 rounded-full animate-bounce"></div>
            <div className="w-3 h-3 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
            <div className="w-3 h-3 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
          </div>
        </div>
        <p className="text-center text-gray-600 font-semibold">
          AI 正在生成您的文案...
        </p>
      </div>
    </div>
  )
}
