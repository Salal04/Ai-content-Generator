import { Link } from 'react-router-dom'
import './About.css'

const TEAM = [
  { name: 'Aria Chen', role: 'CEO & Co-Founder', init: 'AC', color: '#7c5cfc', bio: 'Former ML lead at Google. Passionate about democratizing content creation.' },
  { name: 'Marcus Webb', role: 'CTO & Co-Founder', init: 'MW', color: '#00e5ff', bio: 'Ex-Staff Engineer at Meta AI. Built large-scale video processing infrastructure.' },
  { name: 'Priya Nair', role: 'Head of Product', init: 'PN', color: '#ff4df4', bio: '10 years in creator economy. Previously at YouTube Studio product team.' },
  { name: 'Omar Khalil', role: 'Lead AI Engineer', init: 'OK', color: '#ffc940', bio: 'PhD in NLP from CMU. Designed our transcription and summarization pipelines.' },
]

const VALUES = [
  { icon: '🎯', title: 'Creator-First', desc: 'Every feature starts with a creator\'s problem. We ship what makes your life easier, not what looks good in a press release.' },
  { icon: '⚡', title: 'Speed Matters', desc: 'Time is your most valuable resource. We obsess over processing speed and UI responsiveness at every level.' },
  { icon: '🔒', title: 'Privacy by Design', desc: 'Your content is yours. We never train on your data, and we delete uploaded files within 24 hours.' },
  { icon: '🌍', title: 'Global by Default', desc: 'Content creation is borderless. We support 40+ languages and build for creators everywhere, not just in Silicon Valley.' },
]

export default function About() {
  return (
    <main className="about-page page-wrapper">
      <div className="about-orb" />
      <div className="container">
        {/* Header */}
        <div className="about-header">
          <span className="badge">✦ Our Story</span>
          <h1 className="about-title">
            Built by creators,<br />
            <span className="grad-text">for creators.</span>
          </h1>
          <p className="about-sub">
            We started FrameAI because we were tired of spending 80% of our time on post-production and 20% on what actually matters — making great content. We knew AI could flip that ratio.
          </p>
        </div>

        {/* Mission */}
        <div className="mission-card">
          <div className="mission-badge">Our Mission</div>
          <p className="mission-text">
            "Make it possible for any creator, anywhere, to produce platform-ready content as fast as they can think of ideas."
          </p>
          <div className="mission-divider" />
          <div className="mission-stats">
            {[['2023', 'Founded'], ['50K+', 'Creators'], ['2.4M+', 'Videos'], ['$4.2M', 'Raised']].map(([v, l]) => (
              <div key={l} className="mission-stat">
                <div className="ms-val grad-text">{v}</div>
                <div className="ms-label">{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Values */}
        <div className="values-section">
          <div className="section-header">
            <span className="badge">✦ What We Believe</span>
            <h2 className="section-title">Our <span className="grad-text">values</span></h2>
          </div>
          <div className="values-grid">
            {VALUES.map((v, i) => (
              <div key={i} className="value-card card">
                <span className="value-icon">{v.icon}</span>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Team */}
        <div className="team-section">
          <div className="section-header">
            <span className="badge">✦ The Team</span>
            <h2 className="section-title">Meet the <span className="grad-text">builders</span></h2>
          </div>
          <div className="team-grid">
            {TEAM.map((m, i) => (
              <div key={i} className="team-card card">
                <div className="team-avatar" style={{ background: `linear-gradient(135deg, ${m.color}60, ${m.color}20)`, border: `1px solid ${m.color}40` }}>
                  <span style={{ color: m.color }}>{m.init}</span>
                </div>
                <h3 className="team-name">{m.name}</h3>
                <div className="team-role">{m.role}</div>
                <p className="team-bio">{m.bio}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="cta-banner">
          <div className="cta-glow" />
          <h2>Come build with us.</h2>
          <p>We're hiring across engineering, design, and growth. Remote-first, globally distributed.</p>
          <div className="cta-actions">
            <a href="#" className="btn-primary btn-xl"><span>✦ View Open Roles</span></a>
            <Link to="/upload" className="btn-ghost btn-xl">Try FrameAI</Link>
          </div>
        </div>
      </div>
    </main>
  )
}
