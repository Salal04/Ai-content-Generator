import { useState } from 'react'
import { Link } from 'react-router-dom'
import './Pricing.css'

const PLANS = [
  {
    name: 'Starter',
    price: { monthly: 0, annual: 0 },
    badge: null,
    desc: 'Perfect for exploring AI content generation.',
    features: [
      '5 video exports/month',
      'Scripts & Captions',
      '720p max resolution',
      'YouTube & TikTok',
      'Community support',
    ],
    cta: 'Get Started Free',
    accent: '#7a78a0',
    highlighted: false,
  },
  {
    name: 'Creator',
    price: { monthly: 29, annual: 19 },
    badge: '⚡ Most Popular',
    desc: 'For serious creators ready to scale.',
    features: [
      '100 video exports/month',
      'All output types',
      '4K resolution support',
      'All 5 platforms',
      'Thumbnail generator',
      'Priority processing',
      'Email support',
    ],
    cta: 'Start Creator Plan',
    accent: '#7c5cfc',
    highlighted: true,
  },
  {
    name: 'Studio',
    price: { monthly: 99, annual: 69 },
    badge: null,
    desc: 'For agencies and power publishers.',
    features: [
      'Unlimited exports',
      'Team collaboration (5 seats)',
      'API access',
      'Custom brand voice',
      'White-label exports',
      'Analytics dashboard',
      'Dedicated support',
    ],
    cta: 'Start Studio Plan',
    accent: '#00e5ff',
    highlighted: false,
  },
]

const FAQS = [
  { q: 'Can I cancel anytime?', a: 'Yes, absolutely. No contracts, no fees. Cancel from your dashboard in one click.' },
  { q: 'What video formats do you support?', a: 'We support MP4, MOV, AVI, MKV, and most common video formats up to 2GB per file.' },
  { q: 'How accurate are the captions?', a: 'Our captions achieve 98%+ accuracy across 40+ languages, powered by Whisper and proprietary models.' },
  { q: 'Is my content private?', a: 'Yes. Videos are processed securely and permanently deleted within 24 hours of generation.' },
]

export default function Pricing() {
  const [annual, setAnnual] = useState(false)

  return (
    <main className="pricing-page page-wrapper">
      <div className="pricing-orb" />
      <div className="container">
        <div className="pricing-header">
          <span className="badge">✦ Simple Pricing</span>
          <h1 className="pricing-title">Pay for results,<br /><span className="grad-text">not complexity.</span></h1>
          <p className="pricing-sub">Start free, scale as you grow. No hidden fees, ever.</p>

          <div className="billing-toggle">
            <span className={!annual ? 'active' : ''}>Monthly</span>
            <button
              className={`toggle-track ${annual ? 'on' : ''}`}
              onClick={() => setAnnual(!annual)}
              aria-label="Toggle annual billing"
            >
              <span className="toggle-thumb" />
            </button>
            <span className={annual ? 'active' : ''}>
              Annual
              <span className="save-tag">Save 33%</span>
            </span>
          </div>
        </div>

        <div className="plans-grid">
          {PLANS.map((plan, i) => (
            <div
              key={i}
              className={`plan-card ${plan.highlighted ? 'highlighted' : ''}`}
              style={{ '--plan-accent': plan.accent }}
            >
              {plan.highlighted && <div className="plan-glow" />}
              {plan.badge && <div className="plan-badge">{plan.badge}</div>}
              <div className="plan-name">{plan.name}</div>
              <div className="plan-price">
                <span className="price-cur">$</span>
                <span className="price-val">
                  {annual ? plan.price.annual : plan.price.monthly}
                </span>
                <span className="price-period">/ mo</span>
              </div>
              {annual && plan.price.monthly > 0 && (
                <div className="price-note">billed annually (${plan.price.annual * 12}/yr)</div>
              )}
              <p className="plan-desc">{plan.desc}</p>
              <ul className="plan-features">
                {plan.features.map((f, j) => (
                  <li key={j}><span className="check">✓</span>{f}</li>
                ))}
              </ul>
              <Link
                to="/upload"
                className={plan.highlighted ? 'btn-primary plan-cta' : 'btn-ghost plan-cta'}
              >
                <span>{plan.cta}</span>
              </Link>
            </div>
          ))}
        </div>

        {/* FAQ */}
        <div className="faq-section">
          <h2 className="faq-title">Frequently Asked Questions</h2>
          <div className="faq-grid">
            {FAQS.map((f, i) => (
              <div key={i} className="faq-item">
                <div className="faq-q">{f.q}</div>
                <div className="faq-a">{f.a}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}
