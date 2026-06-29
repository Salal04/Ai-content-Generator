import { Link } from 'react-router-dom'
import './Features.css'

const CAPABILITIES = [
  {
    title: 'Intelligent Transcription',
    icon: '🎙️',
    desc: 'Powered by Whisper Large v3, our transcription engine handles accents, overlapping speech, and low-quality audio with 98%+ accuracy across 40 languages.',
    tags: ['40+ Languages', 'Speaker Diarization', 'Noise Reduction'],
    color: '#7c5cfc',
  },
  {
    title: 'Script Architecture',
    icon: '📝',
    desc: 'Not just a transcript — a structured, engaging script. Our models understand hooks, pacing, CTAs, and storytelling. Every script is written for maximum retention.',
    tags: ['Hook Writing', 'CTA Optimization', 'Format-Aware'],
    color: '#00e5ff',
  },
  {
    title: 'Viral Hook Generator',
    icon: '🔥',
    desc: 'Analyze top-performing content in your niche and generate openings calibrated for the algorithm. First 3 seconds determine 70% of retention.',
    tags: ['A/B Variants', 'Platform-Tuned', 'Trend-Aware'],
    color: '#ff4df4',
  },
  {
    title: 'Dynamic Thumbnails',
    icon: '🖼️',
    desc: 'AI-composed thumbnails using your video frames and brand palette. Face detection, text overlay, and high-contrast composition — optimized for CTR.',
    tags: ['Face Detection', 'Brand Colors', 'CTR Optimized'],
    color: '#ffc940',
  },
  {
    title: 'Smart Short Clips',
    icon: '⚡',
    desc: 'Automatically detect the most engaging 15–60 second moments for Shorts, Reels, and TikToks. Scene detection, energy analysis, quote extraction.',
    tags: ['Scene Detection', 'Energy Score', 'Auto-Crop'],
    color: '#00e5ff',
  },
  {
    title: 'Platform SEO',
    icon: '📊',
    desc: 'Keyword-rich descriptions, chapter markers, hashtag sets, and meta titles tailored for YouTube, TikTok, Instagram, and LinkedIn\'s ranking systems.',
    tags: ['Keyword Research', 'Chapter Marks', 'Hashtag Sets'],
    color: '#7c5cfc',
  },
]

const INTEGRATIONS = [
  { name: 'YouTube', icon: '▶' },
  { name: 'TikTok', icon: '♪' },
  { name: 'Instagram', icon: '◈' },
  { name: 'LinkedIn', icon: 'in' },
  { name: 'Notion', icon: 'N' },
  { name: 'Zapier', icon: 'Z' },
  { name: 'Make', icon: 'M' },
  { name: 'API', icon: '</>' },
]

export default function Features() {
  return (
    <main className="features-page page-wrapper">
      <div className="feat-orb feat-orb-1" />
      <div className="feat-orb feat-orb-2" />
      <div className="container">
        <div className="features-header">
          <span className="badge">✦ Capabilities</span>
          <h1 className="features-title">
            Everything you need to<br />
            <span className="grad-text">dominate any platform.</span>
          </h1>
          <p className="features-sub">
            One AI suite. Six powerful output modes. Built for the way modern creators actually work.
          </p>
        </div>

        <div className="capabilities-grid">
          {CAPABILITIES.map((cap, i) => (
            <div key={i} className="capability-card" style={{ '--c': cap.color }}>
              <div className="cap-top">
                <div className="cap-icon" style={{ background: `${cap.color}15`, border: `1px solid ${cap.color}35` }}>
                  {cap.icon}
                </div>
                <div>
                  <h3>{cap.title}</h3>
                </div>
              </div>
              <p>{cap.desc}</p>
              <div className="cap-tags">
                {cap.tags.map(t => (
                  <span key={t} className="cap-tag" style={{ color: cap.color, background: `${cap.color}12`, borderColor: `${cap.color}30` }}>
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Integrations */}
        <div className="integrations-section">
          <div className="section-header">
            <span className="badge">✦ Integrations</span>
            <h2 className="section-title">Fits your <span className="grad-text">existing workflow</span></h2>
            <p className="section-sub">Connect FrameAI to the tools you already use. Automate your entire content pipeline.</p>
          </div>
          <div className="integrations-grid">
            {INTEGRATIONS.map((int, i) => (
              <div key={i} className="integration-card">
                <div className="int-icon">{int.icon}</div>
                <div className="int-name">{int.name}</div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="cta-banner">
          <div className="cta-glow" />
          <h2>See it in action.</h2>
          <p>Upload your first video and watch FrameAI transform it in under 60 seconds.</p>
          <div className="cta-actions">
            <Link to="/upload" className="btn-primary btn-xl"><span>✦ Try It Free</span></Link>
            <Link to="/pricing" className="btn-ghost btn-xl">View Plans</Link>
          </div>
        </div>
      </div>
    </main>
  )
}
