import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Link } from 'react-router-dom'

export default function ResumePanel() {
  const ref = useRef()
  const inView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <section className="section" id="resume" style={{ borderBottom: 'none', paddingBottom: '0' }}>
      <div className="container" ref={ref}>
        <motion.div
          className="resume-panel"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="resume-panel-glow" />
          <div className="resume-content">
            <div className="resume-icon">
              <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.5" stroke="currentColor">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                <polyline points="14 2 14 8 20 8"></polyline>
                <line x1="16" y1="13" x2="8" y2="13"></line>
                <line x1="16" y1="17" x2="8" y2="17"></line>
                <polyline points="10 9 9 9 8 9"></polyline>
              </svg>
            </div>
            <div className="resume-text">
              <h2 className="resume-title">Curriculum Vitae</h2>
              <p className="resume-desc">
                A detailed overview of my professional experience, education, and technical skills.
              </p>
            </div>
          </div>
          <div className="resume-actions">
            <a href="/resume.pdf" download="Resume.pdf" className="btn-fill" style={{ textDecoration: 'none' }}>
              DOWNLOAD
            </a>
            <Link to="/resume" className="btn-line" style={{ textDecoration: 'none' }}>
              VIEW RESUME
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
