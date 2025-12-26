import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  // Mock analytics data
  const analytics = {
    totalPosts: 15,
    totalEngagement: 1234,
    avgEngagement: 82,
    topPlatform: 'Twitter',
    platformBreakdown: {
      Twitter: 8,
      LinkedIn: 5,
      Instagram: 2
    },
    engagementTrend: [
      { date: '2024-01-01', engagement: 45 },
      { date: '2024-01-02', engagement: 67 },
      { date: '2024-01-03', engagement: 89 }
    ]
  }

  return NextResponse.json({ analytics })
}
