import { NextRequest, NextResponse } from 'next/server'
import { generatePostsWithClaude } from '@/lib/claude'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { activityText, imageInfo, videoInfo } = body

    if (!activityText || activityText.trim().length === 0) {
      return NextResponse.json(
        { error: '活動文字不能為空' },
        { status: 400 }
      )
    }

    const posts = await generatePostsWithClaude(
      activityText,
      imageInfo,
      videoInfo
    )

    return NextResponse.json({ posts })
  } catch (error) {
    console.error('API Error:', error)
    return NextResponse.json(
      { error: 'Failed to generate posts' },
      { status: 500 }
    )
  }
}
