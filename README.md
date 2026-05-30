# Dotbrand 社群發文編輯器

一個單頁操作的智能社群媒體文案生成工具。只要輸入活動資訊，就能直接生成 Facebook、Instagram、Threads 和 LinkedIn 四個平台的最佳化文案，無需切換頁面。

## 🚀 功能特色

- ✍️ **智能文案生成**：使用 Claude AI 生成平台最佳化文案
- 📱 **四平台支援**：Facebook、Instagram、Threads、LinkedIn
- 🎯 **平台特性優化**：每個平台自動調整文案風格、長度和 CTA
- 📸 **媒體支援**：支援圖片和影片資訊輸入
- 📋 **一鍵複製**：輕鬆複製每個平台的文案
- 💻 **響應式設計**：支援桌面和行動裝置
- 🌐 **雲端部署就緒**：可直接部署到 Vercel/Netlify

## 📋 技術棧

- **Frontend**: React 18 + Next.js 14
- **Backend**: Next.js API Routes
- **AI**: Anthropic Claude API
- **Styling**: Tailwind CSS
- **TypeScript**: 類型安全
- **Deployment**: Vercel/Netlify Ready

## 🛠️ 安裝和使用

### 前置要求

- Node.js 18+
- npm 或 yarn
- Anthropic API Key ([獲取 API Key](https://console.anthropic.com))

### 安裝步驟

1. **複製環境變數**
   ```bash
   cp .env.example .env.local
   ```

2. **設定 API Key**
   編輯 `.env.local` 文件：
   ```
   ANTHROPIC_API_KEY=your-api-key-here
   ```

3. **安裝依賴**
   ```bash
   npm install
   ```

4. **運行開發伺服器**
   ```bash
   npm run dev
   ```

5. **開啟應用**
   在瀏覽器中開啟 [http://localhost:3000](http://localhost:3000)

## 📖 使用指南

1. **輸入活動資訊**
   - 在左側表單中輸入活動的文字描述
   - 選填：添加圖片或影片資訊

2. **生成文案**
   - 點擊「✨ 生成文案」按鈕
   - 等待 AI 生成文案（通常 5-10 秒）

3. **查看和複製**
   - 右側顯示四個平台的最佳化文案
   - 點擊「📋 複製」按鈕複製文案到剪貼板

## 📊 平台指南

### 👍 Facebook
- 長度：2-5 段
- 風格：親切、隨性、重視互動
- CTA：鼓勵留言、分享、點讚
- 標籤：5-10 個 hashtag

### 📷 Instagram
- 長度：3-5 句
- 風格：高級、精緻、視覺導向
- CTA：鼓勵保存、分享
- 標籤：20-30 個 hashtag

### 💬 Threads
- 長度：1-2 句
- 風格：直接、簡潔、易於討論
- CTA：開放式提問
- 標籤：3-5 個 hashtag

### 💼 LinkedIn
- 長度：3-7 段
- 風格：專業、有見地
- CTA：邀請討論
- 標籤：5-10 個專業相關 hashtag

## 🚀 部署指南

### 部署到 Vercel

1. **推送到 GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **連接到 Vercel**
   - 訪問 [vercel.com](https://vercel.com)
   - 導入 GitHub 倉庫
   - 設定環境變數 `ANTHROPIC_API_KEY`
   - 部署

> 本專案已包含 `vercel.json` 配置，Vercel 會自動識別 Next.js 應用。

### 部署到 Netlify

1. **連接到 Netlify**
   - 訪問 [netlify.com](https://netlify.com)
   - 導入 GitHub 倉庫
   - 設定構建命令：`npm run build`
   - 設定環境變數 `ANTHROPIC_API_KEY`
   - 部署

> 本專案已包含 `netlify.toml` 與 `@netlify/plugin-nextjs`，可直接支援 Next.js 應用部署。

## 🔄 API 端點

### `POST /api/generate-posts`

生成四個平台的最佳化文案。

**請求體**
```json
{
  "activityText": "活動的詳細文字描述",
  "imageInfo": "圖片資訊（選填）",
  "videoInfo": "影片資訊（選填）"
}
```

**回應**
```json
{
  "posts": {
    "facebook": "Facebook 文案",
    "instagram": "Instagram 文案",
    "threads": "Threads 文案",
    "linkedin": "LinkedIn 文案"
  }
}
```

**錯誤回應**
```json
{
  "error": "錯誤訊息"
}
```

## 📁 項目結構

```
src/
├── app/
│   ├── api/
│   │   └── generate-posts/
│   │       └── route.ts           # API 端點
│   ├── layout.tsx                 # 根佈局
│   ├── page.tsx                   # 首頁
│   └── globals.css                # 全局樣式
├── components/
│   ├── InputForm.tsx              # 輸入表單元件
│   ├── OutputCards.tsx            # 輸出卡片容器
│   ├── PlatformCard.tsx           # 單個平台卡片
│   └── LoadingSpinner.tsx         # 加載動畫
├── lib/
│   └── claude.ts                  # Claude API 整合
└── styles/                        # 樣式檔案

```

## 🐛 故障排除

### API Key 無效
- 確認 API Key 正確設定在 `.env.local`
- 檢查 [Anthropic 控制台](https://console.anthropic.com) 中的 API Key 是否仍然有效

### 生成失敗
- 檢查網路連接
- 確認 Anthropic API 服務正常運行
- 查看瀏覽器控制台中的錯誤訊息

### 頁面加載緩慢
- 清除瀏覽器快取
- 重新啟動開發伺服器
- 檢查 Claude API 延遲

## 📝 開發指南

### 添加新的平台

1. 在 `src/lib/claude.ts` 中的 `PLATFORM_GUIDELINES` 添加平台配置
2. 在 `src/components/OutputCards.tsx` 中添加平台到 `platforms` 陣列
3. 測試新平台的文案生成

### 自訂樣式

編輯 `tailwind.config.js` 自訂顏色和主題。

### 修改 Claude 提示

編輯 `src/lib/claude.ts` 中的 `prompt` 變數調整 AI 行為。

## 📄 許可證

MIT License

## 🤝 貢獻

歡迎提交 Issues 和 Pull Requests！

## 📧 支援

如有問題或建議，請提交 GitHub Issue。

---

製作於 2024 年 | Dotbrand 社群發文編輯器
