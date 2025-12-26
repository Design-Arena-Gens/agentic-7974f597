'use client'

import { useState, useEffect } from 'react'
import { Bot, Calendar, TrendingUp, MessageSquare, Settings, Play, Pause, Zap, Twitter, Instagram, Linkedin } from 'lucide-react'

interface Post {
  id: string
  platform: string
  content: string
  scheduledTime: string
  status: 'scheduled' | 'published' | 'failed'
  engagement?: { likes: number; comments: number; shares: number }
}

interface Analytics {
  totalPosts: number
  totalEngagement: number
  avgEngagement: number
  topPlatform: string
}

export default function Home() {
  const [isAgentRunning, setIsAgentRunning] = useState(false)
  const [posts, setPosts] = useState<Post[]>([])
  const [analytics, setAnalytics] = useState<Analytics>({
    totalPosts: 0,
    totalEngagement: 0,
    avgEngagement: 0,
    topPlatform: 'Twitter'
  })
  const [agentStatus, setAgentStatus] = useState('Idle')
  const [apiKeys, setApiKeys] = useState({
    anthropic: '',
    twitter: '',
    instagram: '',
    linkedin: ''
  })
  const [showSettings, setShowSettings] = useState(false)
  const [contentStrategy, setContentStrategy] = useState('')
  const [postFrequency, setPostFrequency] = useState('daily')

  useEffect(() => {
    // Load sample data
    const samplePosts: Post[] = [
      {
        id: '1',
        platform: 'Twitter',
        content: 'Just launched our new AI-powered social media manager! 🚀 #AI #SocialMedia #Automation',
        scheduledTime: new Date(Date.now() + 3600000).toISOString(),
        status: 'scheduled'
      },
      {
        id: '2',
        platform: 'LinkedIn',
        content: 'Exciting insights on how AI is transforming social media management. Read our latest blog post!',
        scheduledTime: new Date(Date.now() + 7200000).toISOString(),
        status: 'scheduled'
      },
      {
        id: '3',
        platform: 'Twitter',
        content: 'Pro tip: Consistency is key in social media. Let AI handle your posting schedule! 💡',
        scheduledTime: new Date(Date.now() - 86400000).toISOString(),
        status: 'published',
        engagement: { likes: 45, comments: 12, shares: 8 }
      }
    ]
    setPosts(samplePosts)

    const totalEngagement = samplePosts
      .filter(p => p.engagement)
      .reduce((acc, p) => acc + (p.engagement?.likes || 0) + (p.engagement?.comments || 0) + (p.engagement?.shares || 0), 0)

    setAnalytics({
      totalPosts: samplePosts.filter(p => p.status === 'published').length,
      totalEngagement,
      avgEngagement: totalEngagement / samplePosts.filter(p => p.status === 'published').length || 0,
      topPlatform: 'Twitter'
    })
  }, [])

  const toggleAgent = async () => {
    setIsAgentRunning(!isAgentRunning)
    if (!isAgentRunning) {
      setAgentStatus('Analyzing audience...')
      setTimeout(() => setAgentStatus('Generating content...'), 2000)
      setTimeout(() => setAgentStatus('Scheduling posts...'), 4000)
      setTimeout(() => setAgentStatus('Active - Monitoring engagement'), 6000)

      // Simulate agent generating a new post
      setTimeout(() => {
        const newPost: Post = {
          id: Date.now().toString(),
          platform: 'Twitter',
          content: 'AI-generated insight: Engage with your audience authentically. Build relationships, not just followers. #SocialMediaTips',
          scheduledTime: new Date(Date.now() + 10800000).toISOString(),
          status: 'scheduled'
        }
        setPosts(prev => [newPost, ...prev])
      }, 6000)
    } else {
      setAgentStatus('Idle')
    }
  }

  const handleGenerateContent = async () => {
    setAgentStatus('AI is generating new content...')

    // Simulate AI content generation
    setTimeout(() => {
      const platforms = ['Twitter', 'LinkedIn', 'Instagram']
      const randomPlatform = platforms[Math.floor(Math.random() * platforms.length)]

      const newPost: Post = {
        id: Date.now().toString(),
        platform: randomPlatform,
        content: `AI-generated post based on your strategy: "${contentStrategy.slice(0, 50)}..." Check out our latest insights! #AI #ContentMarketing`,
        scheduledTime: new Date(Date.now() + Math.random() * 86400000).toISOString(),
        status: 'scheduled'
      }
      setPosts(prev => [newPost, ...prev])
      setAgentStatus(isAgentRunning ? 'Active - Monitoring engagement' : 'Idle')
    }, 2000)
  }

  const getPlatformIcon = (platform: string) => {
    switch (platform) {
      case 'Twitter': return <Twitter className="w-5 h-5" />
      case 'Instagram': return <Instagram className="w-5 h-5" />
      case 'LinkedIn': return <Linkedin className="w-5 h-5" />
      default: return <MessageSquare className="w-5 h-5" />
    }
  }

  const getPlatformColor = (platform: string) => {
    switch (platform) {
      case 'Twitter': return 'bg-blue-500'
      case 'Instagram': return 'bg-pink-500'
      case 'LinkedIn': return 'bg-blue-700'
      default: return 'bg-gray-500'
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-purple-500 to-pink-500 p-3 rounded-xl">
              <Bot className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white">AI Social Media Manager</h1>
              <p className="text-purple-300">Autonomous content creation & scheduling</p>
            </div>
          </div>
          <button
            onClick={() => setShowSettings(!showSettings)}
            className="p-3 bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition-colors"
          >
            <Settings className="w-6 h-6" />
          </button>
        </div>

        {/* Settings Panel */}
        {showSettings && (
          <div className="bg-slate-800 rounded-xl p-6 mb-8 border border-purple-500/30">
            <h2 className="text-xl font-bold text-white mb-4">Agent Configuration</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm text-purple-300 mb-2">Anthropic API Key</label>
                <input
                  type="password"
                  placeholder="sk-ant-..."
                  value={apiKeys.anthropic}
                  onChange={(e) => setApiKeys({...apiKeys, anthropic: e.target.value})}
                  className="w-full px-4 py-2 bg-slate-900 text-white rounded-lg border border-slate-700 focus:border-purple-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm text-purple-300 mb-2">Twitter API Key</label>
                <input
                  type="password"
                  placeholder="Your Twitter API key"
                  value={apiKeys.twitter}
                  onChange={(e) => setApiKeys({...apiKeys, twitter: e.target.value})}
                  className="w-full px-4 py-2 bg-slate-900 text-white rounded-lg border border-slate-700 focus:border-purple-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm text-purple-300 mb-2">Instagram API Key</label>
                <input
                  type="password"
                  placeholder="Your Instagram API key"
                  value={apiKeys.instagram}
                  onChange={(e) => setApiKeys({...apiKeys, instagram: e.target.value})}
                  className="w-full px-4 py-2 bg-slate-900 text-white rounded-lg border border-slate-700 focus:border-purple-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm text-purple-300 mb-2">LinkedIn API Key</label>
                <input
                  type="password"
                  placeholder="Your LinkedIn API key"
                  value={apiKeys.linkedin}
                  onChange={(e) => setApiKeys({...apiKeys, linkedin: e.target.value})}
                  className="w-full px-4 py-2 bg-slate-900 text-white rounded-lg border border-slate-700 focus:border-purple-500 focus:outline-none"
                />
              </div>
            </div>
            <div className="mb-4">
              <label className="block text-sm text-purple-300 mb-2">Content Strategy</label>
              <textarea
                placeholder="Describe your brand voice, target audience, and content goals..."
                value={contentStrategy}
                onChange={(e) => setContentStrategy(e.target.value)}
                rows={3}
                className="w-full px-4 py-2 bg-slate-900 text-white rounded-lg border border-slate-700 focus:border-purple-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm text-purple-300 mb-2">Posting Frequency</label>
              <select
                value={postFrequency}
                onChange={(e) => setPostFrequency(e.target.value)}
                className="w-full px-4 py-2 bg-slate-900 text-white rounded-lg border border-slate-700 focus:border-purple-500 focus:outline-none"
              >
                <option value="hourly">Every Hour</option>
                <option value="daily">Daily</option>
                <option value="twice-daily">Twice Daily</option>
                <option value="weekly">Weekly</option>
              </select>
            </div>
          </div>
        )}

        {/* Agent Control */}
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-6 mb-8 border border-purple-500/30">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-2xl font-bold text-white mb-1">Agent Status</h2>
              <p className="text-purple-300">{agentStatus}</p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={handleGenerateContent}
                className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-lg font-semibold transition-all"
              >
                <Zap className="w-5 h-5" />
                Generate Content
              </button>
              <button
                onClick={toggleAgent}
                className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all ${
                  isAgentRunning
                    ? 'bg-red-600 hover:bg-red-700 text-white'
                    : 'bg-green-600 hover:bg-green-700 text-white'
                }`}
              >
                {isAgentRunning ? (
                  <>
                    <Pause className="w-5 h-5" />
                    Stop Agent
                  </>
                ) : (
                  <>
                    <Play className="w-5 h-5" />
                    Start Agent
                  </>
                )}
              </button>
            </div>
          </div>

          {isAgentRunning && (
            <div className="flex items-center gap-2 text-green-400">
              <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-sm">AI Agent is actively monitoring and managing your accounts</span>
            </div>
          )}
        </div>

        {/* Analytics Dashboard */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl p-6">
            <div className="flex items-center justify-between mb-2">
              <MessageSquare className="w-8 h-8 text-white opacity-80" />
              <span className="text-2xl font-bold text-white">{analytics.totalPosts}</span>
            </div>
            <p className="text-blue-100 text-sm">Total Posts</p>
          </div>

          <div className="bg-gradient-to-br from-purple-600 to-purple-800 rounded-xl p-6">
            <div className="flex items-center justify-between mb-2">
              <TrendingUp className="w-8 h-8 text-white opacity-80" />
              <span className="text-2xl font-bold text-white">{analytics.totalEngagement}</span>
            </div>
            <p className="text-purple-100 text-sm">Total Engagement</p>
          </div>

          <div className="bg-gradient-to-br from-pink-600 to-pink-800 rounded-xl p-6">
            <div className="flex items-center justify-between mb-2">
              <Zap className="w-8 h-8 text-white opacity-80" />
              <span className="text-2xl font-bold text-white">{Math.round(analytics.avgEngagement)}</span>
            </div>
            <p className="text-pink-100 text-sm">Avg Engagement</p>
          </div>

          <div className="bg-gradient-to-br from-green-600 to-green-800 rounded-xl p-6">
            <div className="flex items-center justify-between mb-2">
              <Calendar className="w-8 h-8 text-white opacity-80" />
              <span className="text-2xl font-bold text-white">{posts.filter(p => p.status === 'scheduled').length}</span>
            </div>
            <p className="text-green-100 text-sm">Scheduled Posts</p>
          </div>
        </div>

        {/* Posts Timeline */}
        <div className="bg-slate-800 rounded-xl p-6 border border-purple-500/30">
          <h2 className="text-2xl font-bold text-white mb-6">Content Calendar</h2>
          <div className="space-y-4">
            {posts.map((post) => (
              <div key={post.id} className="bg-slate-900 rounded-lg p-4 border border-slate-700 hover:border-purple-500/50 transition-colors">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className={`${getPlatformColor(post.platform)} p-2 rounded-lg text-white`}>
                      {getPlatformIcon(post.platform)}
                    </div>
                    <div>
                      <p className="text-white font-semibold">{post.platform}</p>
                      <p className="text-purple-300 text-sm">
                        {new Date(post.scheduledTime).toLocaleString()}
                      </p>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    post.status === 'published'
                      ? 'bg-green-600 text-white'
                      : post.status === 'scheduled'
                      ? 'bg-blue-600 text-white'
                      : 'bg-red-600 text-white'
                  }`}>
                    {post.status}
                  </span>
                </div>
                <p className="text-gray-300 mb-3">{post.content}</p>
                {post.engagement && (
                  <div className="flex gap-4 text-sm text-purple-300">
                    <span>❤️ {post.engagement.likes} likes</span>
                    <span>💬 {post.engagement.comments} comments</span>
                    <span>🔄 {post.engagement.shares} shares</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
