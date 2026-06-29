import { useState, useEffect } from 'react'
import { NavLink, Link } from 'react-router-dom'
import './Navbar.css'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const links = [
    { to: '/', label: 'Home' },
    { to: '/features', label: 'Features' },
    { to: '/pricing', label: 'Pricing' },
    { to: '/about', label: 'About' },
    { to: '/upload', label: 'Uploads' },
  ]

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-inner container">
        <Link to="/" className="nav-logo">
          <div className="logo-icon">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
              <path d="M14 2L26 8V20L14 26L2 20V8L14 2Z" stroke="url(#grad)" strokeWidth="1.5" fill="rgba(124,92,252,0.1)"/>
              <circle cx="14" cy="14" r="4" fill="url(#grad)"/>
              <path d="M14 2V8M14 20V26M2 8L8 11M20 17L26 20M2 20L8 17M20 11L26 8" stroke="url(#grad)" strokeWidth="1.2" opacity="0.6"/>
              <defs>
                <linearGradient id="grad" x1="2" y1="2" x2="26" y2="26" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#7c5cfc"/>
                  <stop offset="1" stopColor="#00e5ff"/>
                </linearGradient>
              </defs>
            </svg>
          </div>
          <span className="logo-text">Frame<span className="logo-ai">AI</span></span>
        </Link>

        <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {links.map(link => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="nav-cta">
          <Link to="/generate" className="btn-primary" onClick={() => setMenuOpen(false)}>
            <span>✦ Generate Content</span>
          </Link>
        </div>

        <button
          className={`hamburger ${menuOpen ? 'open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span/><span/><span/>
        </button>
      </div>

      {menuOpen && (
        <div className="mobile-menu">
          {links.map(link => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) => isActive ? 'mobile-link active' : 'mobile-link'}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </NavLink>
          ))}
          <Link to="/generate" className="btn-primary" style={{marginTop: '12px', justifyContent: 'center'}} onClick={() => setMenuOpen(false)}>
            <span>✦ Generate Content</span>
          </Link>
        </div>
      )}
    </nav>
  )
}
