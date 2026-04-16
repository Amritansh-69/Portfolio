import { useNavigate } from 'react-router-dom'
import Cursor from '../components/Cursor'

export default function ResumePage() {
  const navigate = useNavigate()

  return (
    <>
      <Cursor />
      <div style={{ width: '100%', height: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg)' }}>
        <div style={{ padding: '1.5rem clamp(1.5rem, 5vw, 4.5rem)', display: 'flex', alignItems: 'center', borderBottom: '1px solid var(--border)', background: 'var(--bg)', zIndex: 10 }}>
          <button onClick={() => navigate(-1)} style={{ color: 'var(--muted)', display: 'flex', alignItems: 'center', gap: '10px', cursor: 'none', background: 'none', border: 'none', padding: 0 }} className="nav-link">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="19" y1="12" x2="5" y2="12"></line>
              <polyline points="12 19 5 12 12 5"></polyline>
            </svg>
            <span style={{ fontFamily: 'var(--font-m)', fontSize: '0.75rem', letterSpacing: '2px' }}>BACK TO PORTFOLIO</span>
          </button>
        </div>
        <object data="/resume.pdf" type="application/pdf" style={{ flex: 1, width: '100%' }}>
          <div style={{ padding: '8rem 2rem', textAlign: 'center', color: 'var(--text)' }}>
            <p style={{ marginBottom: '1.5rem', opacity: 0.7 }}>It appears you don't have a PDF plugin for this browser.</p>
            <a href="/resume.pdf" className="btn-fill" style={{ display: 'inline-block' }}>Download Resume PDF</a>
          </div>
        </object>
      </div>
    </>
  )
}
