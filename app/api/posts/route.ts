import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  // Mock posts data
  const posts = [
    {
      id: '1',
      platform: 'Twitter',
      content: 'Sample post from AI agent',
      scheduledTime: new Date().toISOString(),
      status: 'scheduled'
    }
  ]

  return NextResponse.json({ posts })
}

export async function POST(request: NextRequest) {
  try {
    const postData = await request.json()

    // Here you would integrate with social media APIs
    // For now, return success

    return NextResponse.json({
      success: true,
      post: {
        ...postData,
        id: Date.now().toString(),
        status: 'scheduled'
      }
    })

  } catch (error) {
    console.error('Post API error:', error)
    return NextResponse.json(
      { error: 'Failed to create post' },
      { status: 500 }
    )
  }
}
