import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Dotbrand 社群發文編輯器',
  description: '一鍵生成 Facebook、Instagram、Threads、LinkedIn 最佳化文案',
  keywords: ['社群媒體', '文案生成', '內容行銷', 'AI'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-TW">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body>
        <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
          {children}
        </main>
      </body>
    </html>
  )
}
