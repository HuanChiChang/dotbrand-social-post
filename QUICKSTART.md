# 🚀 快速開始指南

## 📝 步驟 1：設定 API Key

1. 獲取 Anthropic API Key：
   - 訪問 https://console.anthropic.com
   - 登入並建立 API Key
   - 複製 API Key

2. 設定環境變數：
   ```bash
   # 複製環境變數範本
   cp .env.example .env.local
   ```

3. 編輯 `.env.local`：
   ```
   ANTHROPIC_API_KEY=your-api-key-here
   ```

## 🏃 步驟 2：啟動開發伺服器

### 方式 1：使用 VS Code 任務（推薦）
1. 按下 `Ctrl+Shift+B` 開啟任務菜單
2. 選擇「🚀 Start Dev Server」
3. 伺服器將在 http://localhost:3000 啟動

### 方式 2：使用終端機
```bash
npm run dev
```

### 方式 3：使用 PowerShell 或 Bash
```bash
npm install   # 如果還未安裝依賴
npm run dev
```

## 🌐 訪問應用

打開瀏覽器，訪問：
```
http://localhost:3000
```

## 💡 使用指南

1. **填寫活動資訊**
   - 活動文字：必填，描述您的活動
   - 圖片資訊：選填，例如「3 張商品照片」
   - 影片資訊：選填，例如「30 秒產品展示影片」

2. **生成文案**
   - 點擊「✨ 生成文案」按鈕
   - 等待 AI 處理（通常 5-10 秒）

3. **複製和使用**
   - 每個平台下方有「📋 複製」按鈕
   - 點擊即可複製文案到剪貼板
   - 貼到對應的社群媒體平台

## 🧪 測試 API

如果您想測試 API 端點，可以使用 cURL：

```bash
curl -X POST http://localhost:3000/api/generate-posts \
  -H "Content-Type: application/json" \
  -d '{
    "activityText": "我們推出了新產品！",
    "imageInfo": "2 張產品照片",
    "videoInfo": "60 秒產品示範影片"
  }'
```

## 🔧 常見問題

### Q: 頁面無法加載？
**A:** 
- 確認開發伺服器正在運行
- 檢查瀏覽器控制台中的錯誤
- 清除瀏覽器快取（Ctrl+Shift+Delete）

### Q: API 返回錯誤？
**A:**
- 確認 `ANTHROPIC_API_KEY` 正確設定
- 查看 terminal 中的錯誤訊息
- 檢查 API Key 是否有效

### Q: 文案生成很慢？
**A:**
- Claude API 可能繁忙，請稍候片刻
- 檢查網路連接
- 嘗試重新刷新頁面

### Q: 如何停止開發伺服器？
**A:**
- 在 terminal 中按 `Ctrl+C`
- 或在 VS Code 中點擊「停止」按鈕

## 📚 進階配置

### 修改 AI 提示詞
編輯 `src/lib/claude.ts` 中的 `PLATFORM_GUIDELINES` 物件以自訂每個平台的指南。

### 自訂樣式
編輯 `tailwind.config.js` 來修改顏色主題和其他樣式。

### 添加新平台
1. 在 `src/lib/claude.ts` 中的 `PLATFORM_GUIDELINES` 添加新平台
2. 在 `src/components/OutputCards.tsx` 中的 `platforms` 陣列中添加
3. 重新啟動開發伺服器

## 🚀 生產部署

### 構建生產版本
```bash
npm run build
npm start
```

### 部署到 Vercel
```bash
npm install -g vercel
vercel
```

### 部署到 Netlify
- 推送代碼到 GitHub
- 連接到 Netlify
- 設定環境變數
- 自動部署

## 📖 查看完整文檔

查看 [README.md](README.md) 獲取更詳細的文檔。

---

祝您使用愉快！如有問題，請查看項目中的相關文件或提交 Issue。
