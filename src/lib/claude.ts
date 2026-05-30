import { Anthropic } from '@anthropic-ai/sdk'

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
})

const PLATFORM_GUIDELINES = {
  facebook: {
    name: '臉書',
    emoji: '👍',
    maxLength: 63206,
    guidelines: `
      - 目標受眾：年齡層廣泛，重視社群互動和分享
      - 風格：親切、隨性、常用表情符號和貼圖
      - CTA：鼓勵留言、分享、點讚
      - 最佳內容：故事性強、有趣、有號召力
      - 文案長度：中等（2-5 段）
      - 標籤：使用適度的 hashtag，通常 5-10 個
    `,
  },
  instagram: {
    name: 'Instagram',
    emoji: '📷',
    maxLength: 2200,
    guidelines: `
      - 目標受眾：年輕用戶，視覺導向，追求時尚和生活品味
      - 風格：高級、精緻、具視覺衝擊
      - CTA：鼓勵保存、分享、點讚
      - 最佳內容：美感強、有藝術性、表情符號創意運用
      - 文案長度：簡短有力（3-5 句）
      - 標籤：大量使用 hashtag（20-30 個），提高發現度
      - 特色：開頭吸引注意，前幾行是重點
    `,
  },
  threads: {
    name: 'Threads',
    emoji: '💬',
    maxLength: 500,
    guidelines: `
      - 目標受眾：Twitter/X 用戶轉移來的使用者，追求實時對話
      - 風格：直接、簡潔、有觀點、易於討論
      - CTA：開放式提問，引起對話
      - 最佳內容：有趣的觀點、引起討論、即時性強
      - 文案長度：極短（1-2 句），簡潔有力
      - 標籤：使用 hashtag，但不要過多（3-5 個）
      - 特色：要能激發對話和轉發
    `,
  },
  linkedin: {
    name: 'LinkedIn',
    emoji: '💼',
    maxLength: 3000,
    guidelines: `
      - 目標受眾：專業人士、求職者、商務人員
      - 風格：專業、有見地、正式但不呆板
      - CTA：邀請討論、求讚、求轉發
      - 最佳內容：行業洞察、專業建議、職涯故事
      - 文案長度：較長（3-7 段），可深入討論
      - 標籤：使用專業相關的 hashtag（5-10 個）
      - 特色：數據支持、專業見解、具有商業價值
    `,
  },
}

export async function generatePostsWithClaude(
  activityText: string,
  imageInfo?: string,
  videoInfo?: string
): Promise<Record<string, string>> {
  const mediaContext = [
    imageInfo && `圖片信息：${imageInfo}`,
    videoInfo && `影片信息：${videoInfo}`,
  ]
    .filter(Boolean)
    .join('\n')

  const prompt = `你是一位社群媒體行銷專家。請根據以下活動資訊，為四個不同的平台（Facebook、Instagram、Threads、LinkedIn）分別生成最佳化的文案。

活動資訊：
${activityText}
${mediaContext ? `\n${mediaContext}` : ''}

請按照每個平台的特性和目標受眾來調整文案風格、長度和 CTA：

${Object.entries(PLATFORM_GUIDELINES)
  .map(([key, value]) => `\n**${value.name}** (${value.emoji})\n${value.guidelines}`)
  .join('\n')}

請以以下 JSON 格式返回結果（確保返回有效的 JSON）：
{
  "facebook": "Facebook 文案",
  "instagram": "Instagram 文案",
  "threads": "Threads 文案",
  "linkedin": "LinkedIn 文案"
}

注意：
1. 每個文案都應該是獨立的、針對該平台優化的版本
2. 確保文案不超過各平台的字數限制
3. 使用適當的表情符號和標籤
4. 文案應該吸引人、有行動力
5. 只返回 JSON 物件，不要有其他文字`

  try {
    const message = await client.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 1024,
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
    })

    const responseText =
      message.content[0].type === 'text' ? message.content[0].text : ''

    // 嘗試解析 JSON
    const jsonMatch = responseText.match(/\{[\s\S]*\}/)
    if (!jsonMatch) {
      throw new Error('Failed to parse JSON response from Claude')
    }

    const posts = JSON.parse(jsonMatch[0])
    return posts
  } catch (error) {
    console.error('Claude API Error:', error)
    throw error
  }
}
