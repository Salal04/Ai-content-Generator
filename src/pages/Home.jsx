import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import './Home.css'

const WORDS = ['Scripts', 'Captions', 'Thumbnails', 'Hooks', 'Descriptions', 'Shorts']

function ParticleField() {
  return (
    <div className="particle-field" aria-hidden="true">
      {Array.from({ length: 20 }).map((_, i) => (
        <div
          key={i}
          className="particle"
          style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 12}s`,
            animationDuration: `${10 + Math.random() * 10}s`,
            width: `${2 + Math.random() * 3}px`,
            height: `${2 + Math.random() * 3}px`,
            opacity: 0.3 + Math.random() * 0.4,
          }}
        />
      ))}
    </div>
  )
}

function TypewriterWord() {
  const [idx, setIdx] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const word = WORDS[idx]
    let timeout

    if (!deleting && displayed.length < word.length) {
      timeout = setTimeout(() => setDisplayed(word.slice(0, displayed.length + 1)), 80)
    } else if (!deleting && displayed.length === word.length) {
      timeout = setTimeout(() => setDeleting(true), 2000)
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 45)
    } else if (deleting && displayed.length === 0) {
      setDeleting(false)
      setIdx((idx + 1) % WORDS.length)
    }

    return () => clearTimeout(timeout)
  }, [displayed, deleting, idx])

  return <span className="typewriter">{displayed}<span className="cursor">|</span></span>
}

const FEATURES = [
  { icon: '⚡', color: '#7c5cfc', title: 'Instant Scripts', desc: 'AI generates compelling video scripts from your content in under 10 seconds.' },
  { icon: '🎯', color: '#00e5ff', title: 'Smart Captions', desc: 'Perfectly timed captions with multilingual support, styled for your brand.' },
  { icon: '🖼️', color: '#ff4df4', title: 'Thumb Generator', desc: 'Eye-catching thumbnails crafted to maximize click-through rates.' },
  { icon: '🔥', color: '#ffc940', title: 'Viral Hooks', desc: 'Platform-specific hooks that stop the scroll and drive engagement.' },
  { icon: '📊', color: '#00e5ff', title: 'Analytics Ready', desc: 'Export content optimized for YouTube, TikTok, Instagram, and LinkedIn.' },
  { icon: '🤖', color: '#7c5cfc', title: 'Model Agnostic', desc: 'Powered by a blend of frontier AI models for best-in-class results.' },
]

const STATS = [
  { value: '2.4M+', label: 'Videos Processed' },
  { value: '98%', label: 'Accuracy Rate' },
  { value: '10s', label: 'Avg. Generation Time' },
  { value: '40+', label: 'Languages Supported' },
]

const TESTIMONIALS = [
  { name: 'Sana R.', role: 'YouTube Creator', text: 'FrameAI turned my 45-min podcast into a week\'s worth of shorts, captions, and a killer script. My views went up 3x.', avatar: 'SR' },
  { name: 'Kai P.', role: 'Marketing Lead', text: 'We process 200+ product videos a month. FrameAI saves us 80 hours of editing work. It\'s simply unmatched.', avatar: 'KP' },
  { name: 'Dani M.', role: 'TikTok Creator', text: 'The hooks it writes are insane. Every video it touches gets 5x more engagement. I stopped writing captions myself.', avatar: 'DM' },
]

export default function Home() {
  const heroRef = useRef(null)
  const [visible, setVisible] = useState({})

  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) setVisible(v => ({ ...v, [e.target.dataset.id]: true }))
      }),
      { threshold: 0.15 }
    )
    document.querySelectorAll('[data-id]').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return (
    <main className="home page-wrapper">
      {/* HERO */}
      <section className="hero" ref={heroRef}>
        <div className="hero-grid" aria-hidden="true"/>
        <ParticleField />
        <div className="hero-orb orb-1" />
        <div className="hero-orb orb-2" />
        <div className="hero-orb orb-3" />

        <div className="container hero-content">
          <div className="badge hero-badge">
            <span className="badge-dot" />
            Powered by GPT-4o & Claude 3.5
          </div>

          <h1 className="hero-title">
            Create <TypewriterWord /><br />
            <span className="grad-text">from any video.</span>
          </h1>

          <p className="hero-subtitle">
            Upload a video or drop a URL. FrameAI extracts the essence and generates platform-ready scripts, captions, thumbnails, and hooks — in seconds, not hours.
          </p>

          <div className="hero-actions">
            <Link to="/upload" className="btn-primary btn-xl">
              <span>✦ Start Generating Free</span>
            </Link>
            <a href="#features" className="btn-ghost btn-xl">
              See how it works →
            </a>
          </div>

          <div className="hero-chips">
            {['No credit card needed', '5 free exports', 'Cancel anytime'].map(c => (
              <span key={c} className="chip">✓ {c}</span>
            ))}
          </div>
        </div>

        {/* Hero Preview Card */}
        <div className="container">
          <div className="hero-preview" data-id="preview">
            <div className="preview-bar">
              <span className="dot r"/><span className="dot y"/><span className="dot g"/>
              <span className="preview-title">FrameAI — Generating content…</span>
            </div>
            <div className="preview-body">
              <div className="preview-input">
                <div className="preview-thumb" />
                <div className="preview-meta">
                  <div className="meta-line long" />
                  <div className="meta-line short" />
                  <div className="preview-tag">YouTube · 12:34</div>
                </div>
              </div>
              <div className="preview-output">
                {['Script', 'Captions', 'Thumbnail', 'Hook'].map((item, i) => (
                  <div key={item} className="output-chip" style={{ animationDelay: `${i * 0.3}s` }}>
                    <span className="output-dot" />
                    {item} ready
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="stats-band">
        <div className="container stats-grid">
          {STATS.map((s, i) => (
            <div key={i} className="stat-item">
              <div className="stat-value grad-text">{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section className="section" id="features">
        <div className="container">
          <div className="section-header" data-id="feat-header">
            <span className="badge">✦ What We Do</span>
            <h2 className="section-title">
              One video.<br />
              <span className="grad-text">Infinite content.</span>
            </h2>
            <p className="section-sub">Every format you need for every platform you publish on — generated in a single workflow.</p>
          </div>

          <div className="features-grid">
            {FEATURES.map((f, i) => (
              <div
                key={i}
                className={`card feature-card ${visible[`feat-${i}`] ? 'visible' : ''}`}
                data-id={`feat-${i}`}
                style={{ transitionDelay: `${i * 0.08}s`, '--accent': f.color }}
              >
                <div className="feat-icon" style={{ background: `${f.color}18`, border: `1px solid ${f.color}40` }}>
                  {f.icon}
                </div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section how-section">
        <div className="container">
          <div className="section-header">
            <span className="badge">✦ Process</span>
            <h2 className="section-title">Three steps to <span className="grad-text">viral content</span></h2>
          </div>
          <div className="how-steps">
            {[
              { n: '01', title: 'Upload or Link', desc: 'Drop your video file or paste any URL — YouTube, TikTok, Loom, Drive.' },
              { n: '02', title: 'AI Analyzes', desc: 'Our models transcribe, understand tone, structure, and key moments.' },
              { n: '03', title: 'Export & Publish', desc: 'Download all formats at once, or push directly to your platform.' },
            ].map((step, i) => (
              <div key={i} className="how-step" data-id={`step-${i}`}>
                <div className="step-num">{step.n}</div>
                <div className="step-connector" />
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="badge">✦ Loved By Creators</span>
            <h2 className="section-title">Real results from <span className="grad-text">real creators</span></h2>
          </div>
          <div className="testimonials-grid">
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="card testimonial-card" data-id={`testi-${i}`}>
                <div className="testi-stars">{'★'.repeat(5)}</div>
                <p className="testi-text">"{t.text}"</p>
                <div className="testi-author">
                  <div className="avatar">{t.avatar}</div>
                  <div>
                    <div className="author-name">{t.name}</div>
                    <div className="author-role">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="section">
        <div className="container">
          <div className="cta-banner">
            <div className="cta-glow" />
            <span className="badge">Limited Beta Access</span>
            <h2>Ready to 10× your content output?</h2>
            <p>Join 50,000+ creators already using FrameAI to grow faster with less effort.</p>
            <div className="cta-actions">
              <Link to="/upload" className="btn-primary btn-xl">
                <span>✦ Get Started Free</span>
              </Link>
              <Link to="/pricing" className="btn-ghost btn-xl">View Pricing</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
