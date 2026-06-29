import { useState, useRef } from 'react'
import './uploadVideo.css'

// Point this at your backend. Override with VITE_API_URL in your .env if needed.
const API_BASE_URL = import.meta.env.VITE_API_URL;

const OUTPUT_TYPES = [
  { id: 'shorts', label: 'Shorts', icon: '⚡', desc: 'Short Clips' },
  { id: 'description', label: 'Description', icon: '📊', desc: 'Youtube Url' },
]

const PLATFORMS = ['YouTube', 'TikTok', 'Instagram', 'LinkedIn', 'Twitter']

function ProgressBar({ progress }) {
  return (
    <div className="progress-wrap">
      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${progress}%` }} />
      </div>
      <span className="progress-label">{progress}%</span>
    </div>
  )
}

export default function UploadVideo() {
  const [mode, setMode] = useState('upload') // 'upload' | 'url'
  const [dragOver, setDragOver] = useState(false)
  const [file, setFile] = useState(null)
  const [url, setUrl] = useState('')
  const [selected, setSelected] = useState(['script', 'captions'])
  const [platform, setPlatform] = useState('YouTube')
  const [generating, setGenerating] = useState(false)
  const [progress, setProgress] = useState(0)
  const [done, setDone] = useState(false)
  const [results, setResults] = useState([]) // [{ title, description }, ...]
  const [error, setError] = useState(null)
  const inputRef = useRef()

  const handleFile = (f) => {
    if (f && f.type.startsWith('video/')) setFile(f)
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setDragOver(false)
    const f = e.dataTransfer.files[0]
    handleFile(f)
  }

  const toggleOutput = (id) => {
    setSelected(s => s.includes(id) ? s.filter(x => x !== id) : [...s, id])
  }

  const handleGenerate = async () => {
    if (!file && !url.trim()) return
    setGenerating(true)
    setProgress(0)
    setDone(false)
    setError(null)
    setResults([])

    // Visual progress feedback while the real request is in flight.
    // The backend doesn't stream progress, so this is a smooth simulation
    // that's reconciled with the real result the moment the response lands.
    let p = 0
    const interval = setInterval(() => {
      p += Math.random() * 8
      if (p < 92) setProgress(Math.round(p))
    }, 350)

    try {
      const formData = new FormData()
      if (mode === 'upload' && file) {
        formData.append('video', file)
      } else if (mode === 'url' && url.trim()) {
        formData.append('url', url.trim())
      }
      formData.append('platform', platform)
      formData.append('outputTypes', JSON.stringify(selected))
      console.log(`${API_BASE_URL}/upload`);
      const res = await fetch(`${API_BASE_URL}/upload`, {
        method: 'POST',
        body: formData,
      })

      if (!res.ok) {
        const text = await res.text().catch(() => '')
        throw new Error(text || `Server responded with status ${res.status}`)
      }

      const data = await res.json()
      // Accept either a raw array, or an object wrapping the array
      const items = Array.isArray(data) ? data : (data.results || data.items || [])

      clearInterval(interval)
      setProgress(100)
      setResults(items)
      setTimeout(() => {
        setGenerating(false)
        setDone(true)
      }, 400)
    } catch (err) {
      clearInterval(interval)
      setGenerating(false)
      setProgress(0)
      setError(err.message || 'Something went wrong while generating content.')
    }
  }

  const reset = () => {
    setFile(null)
    setUrl('')
    setDone(false)
    setProgress(0)
    setGenerating(false)
    setResults([])
    setError(null)
  }

  const copyResult = (item) => {
    navigator.clipboard?.writeText(`${item.title}\n\n${item.description}`)
  }

  return (
    <main className="upload-page page-wrapper">
      <div className="upload-bg-orb" />
      <div className="container">
        <div className="upload-header">
          <span className="badge">✦ AI Studio</span>
          <h1 className="upload-title">Upload <span className="grad-text">Content</span></h1>
          <p className="upload-sub">Upload your video or paste a URL to Increase Your Database.</p>
        </div>

        {done ? (
          <div className="done-card">
            <div className="done-icon">✓</div>
            <h2>Content Ready!</h2>
            <p>Your AI-generated content is ready below.</p>

            <div className="done-outputs">
              {results.length === 0 ? (
                <p style={{ opacity: 0.7, fontSize: '14px' }}>
                  No results were returned for this request.
                </p>
              ) : (
                results.map((item, i) => (
                  <div
                    key={i}
                    className="done-output-item"
                    style={{ flexDirection: 'column', alignItems: 'flex-start', gap: '8px' }}
                  >
                    <div className="done-output-name">{item.title}</div>
                    <div
                      className="done-output-size"
                      style={{ whiteSpace: 'normal', lineHeight: 1.5, opacity: 0.85 }}
                    >
                      {item.description}
                    </div>
                    <button className="dl-btn" onClick={() => copyResult(item)}>
                      ⧉ Copy
                    </button>
                  </div>
                ))
              )}
            </div>

            <div className="done-actions">
              <button className="btn-primary" onClick={reset}><span>Generate Another</span></button>
            </div>
          </div>
        ) : (
          <div className="upload-layout">
            {/* LEFT: Input Panel */}
            <div className="input-panel">
              {/* Mode Toggle */}
              <div className="mode-toggle">
                <button
                  className={`mode-btn ${mode === 'upload' ? 'active' : ''}`}
                  onClick={() => setMode('upload')}
                >
                  <span>⬆</span> Upload Video
                </button>
                <button
                  className={`mode-btn ${mode === 'url' ? 'active' : ''}`}
                  onClick={() => setMode('url')}
                >
                  <span>🔗</span> Paste URL
                </button>
              </div>

              {mode === 'upload' ? (
                <div
                  className={`dropzone ${dragOver ? 'drag-over' : ''} ${file ? 'has-file' : ''}`}
                  onDragOver={e => { e.preventDefault(); setDragOver(true) }}
                  onDragLeave={() => setDragOver(false)}
                  onDrop={handleDrop}
                  onClick={() => !file && inputRef.current.click()}
                >
                  <input
                    ref={inputRef}
                    type="file"
                    accept="video/*"
                    hidden
                    onChange={e => handleFile(e.target.files[0])}
                  />
                  {file ? (
                    <div className="file-info">
                      <div className="file-icon">🎬</div>
                      <div className="file-name">{file.name}</div>
                      <div className="file-size">{(file.size / 1024 / 1024).toFixed(1)} MB</div>
                      <button
                        className="remove-file"
                        onClick={e => { e.stopPropagation(); setFile(null) }}
                      >✕ Remove</button>
                    </div>
                  ) : (
                    <>
                      <div className="drop-icon">
                        <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                          <path d="M24 6L38 14V34L24 42L10 34V14L24 6Z" stroke="url(#du)" strokeWidth="1.5" fill="rgba(124,92,252,0.08)"/>
                          <path d="M24 18V30M18 24H30" stroke="url(#du)" strokeWidth="2" strokeLinecap="round"/>
                          <defs>
                            <linearGradient id="du" x1="10" y1="6" x2="38" y2="42" gradientUnits="userSpaceOnUse">
                              <stop stopColor="#7c5cfc"/>
                              <stop offset="1" stopColor="#00e5ff"/>
                            </linearGradient>
                          </defs>
                        </svg>
                      </div>
                      <p className="drop-title">Drop your video here</p>
                      <p className="drop-sub">or <span>click to browse</span></p>
                      <p className="drop-formats">MP4, MOV, AVI, MKV — up to 2GB</p>
                    </>
                  )}
                </div>
              ) : (
                <div className="url-panel">
                  <div className="url-input-wrap">
                    <span className="url-icon">🔗</span>
                    <input
                      type="url"
                      className="url-input"
                      placeholder="https://youtube.com/watch?v=..."
                      value={url}
                      onChange={e => setUrl(e.target.value)}
                    />
                    {url && <button className="url-clear" onClick={() => setUrl('')}>✕</button>}
                  </div>
                  <div className="url-platforms">
                    {['YouTube', 'TikTok', 'Vimeo', 'Loom', 'Drive'].map(p => (
                      <span key={p} className="url-platform-tag">{p}</span>
                    ))}
                  </div>
                </div>
              )}

              {/* Platform */}
              <div className="config-section">
                <h3>Platform</h3>
                <div className="platform-pills">
                  {PLATFORMS.map(p => (
                    <button
                      key={p}
                      className={`platform-pill ${platform === p ? 'active' : ''}`}
                      onClick={() => setPlatform(p)}
                    >{p}</button>
                  ))}
                </div>
              </div>

              {error && (
                <div
                  style={{
                    background: 'rgba(255,80,80,0.1)',
                    border: '1px solid rgba(255,80,80,0.35)',
                    color: '#ff8585',
                    padding: '10px 14px',
                    borderRadius: '10px',
                    fontSize: '13px',
                    marginBottom: '12px',
                  }}
                >
                  ⚠ {error}
                </div>
              )}

              {generating && (
                <div className="generating-state">
                  <div className="gen-spinner" />
                  <div>
                    <div className="gen-label">AI is processing your video…</div>
                    <ProgressBar progress={progress} />
                  </div>
                </div>
              )}

              <button
                className={`btn-primary generate-btn ${(!file && !url.trim()) || generating ? 'disabled' : ''}`}
                onClick={handleGenerate}
                disabled={(!file && !url.trim()) || generating}
              >
                <span>{generating ? 'Generating…' : '✦ Generate Content'}</span>
              </button>
            </div>

            {/* RIGHT: Output Options */}
            <div className="output-panel">
              <h3>Output Types</h3>
              <p className="output-hint">Select what you want to generate:</p>
              <div className="output-grid">
                {OUTPUT_TYPES.map(o => (
                  <button
                    key={o.id}
                    className={`output-option ${selected.includes(o.id) ? 'selected' : ''}`}
                    onClick={() => toggleOutput(o.id)}
                  >
                    <span className="opt-icon">{o.icon}</span>
                    <span className="opt-label">{o.label}</span>
                    <span className="opt-desc">{o.desc}</span>
                    <span className={`opt-check ${selected.includes(o.id) ? 'checked' : ''}`}>
                      {selected.includes(o.id) ? '✓' : '+'}
                    </span>
                  </button>
                ))}
              </div>

              <div className="info-card">
                <div className="info-icon">⚡</div>
                <div>
                  <div className="info-title">Fast Processing</div>
                  <div className="info-text">Most videos process in under 60 seconds.</div>
                </div>
              </div>

              <div className="info-card">
                <div className="info-icon">🔒</div>
                <div>
                  <div className="info-title">Your Content, Private</div>
                  <div className="info-text">Videos are deleted from our servers after processing.</div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  )
}
