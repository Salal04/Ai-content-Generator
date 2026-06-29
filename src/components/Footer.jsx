import { Link } from 'react-router-dom'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-glow" />
      <div className="container footer-inner">
        <div className="footer-brand">
          <div className="footer-logo">
            <svg width="24" height="24" viewBox="0 0 28 28" fill="none">
              <path d="M14 2L26 8V20L14 26L2 20V8L14 2Z" stroke="url(#fg)" strokeWidth="1.5" fill="rgba(124,92,252,0.15)"/>
              <circle cx="14" cy="14" r="4" fill="url(#fg)"/>
              <defs>
                <linearGradient id="fg" x1="2" y1="2" x2="26" y2="26" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#7c5cfc"/>
                  <stop offset="1" stopColor="#00e5ff"/>
                </linearGradient>
              </defs>
            </svg>
            <span className="logo-text">Frame<span className="logo-ai">AI</span></span>
          </div>
          <p>Turn any video into scroll-stopping content with the power of AI. Scripts, captions, thumbnails — done in seconds.</p>
          <div className="footer-socials">
            {['𝕏', 'in', '▶', '◈'].map((s, i) => (
              <a key={i} href="#" className="social-btn">{s}</a>
            ))}
          </div>
        </div>

        <div className="footer-links">
          <div className="footer-col">
            <h4>Product</h4>
            <Link to="/features">Features</Link>
            <Link to="/pricing">Pricing</Link>
            <Link to="/upload">Upload Video</Link>
            <a href="#">API Access</a>
          </div>
          <div className="footer-col">
            <h4>Company</h4>
            <Link to="/about">About</Link>
            <a href="#">Blog</a>
            <a href="#">Careers</a>
            <a href="#">Press</a>
          </div>
          <div className="footer-col">
            <h4>Legal</h4>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Cookie Settings</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">
          <p>© 2025 FrameAI Technologies, Inc. All rights reserved.</p>
          <p>Built with <span className="heart">♥</span> for creators worldwide.</p>
        </div>
      </div>
    </footer>
  )
}
