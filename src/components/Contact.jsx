import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const links = [
  { key: 'EMAIL',    label: 'amritansh.snr@gmail.com', href: 'mailto:amritansh.snr@gmail.com' },
  { key: 'PHONE',    label: '+91 7876 714 599',         href: 'tel:+917876714599' },
  { key: 'GITHUB',   label: 'github.com/amritansh',     href: '#' },
  { key: 'LINKEDIN', label: 'linkedin.com/in/amritansh',href: '#' },
]

export default function Contact() {
  const ref    = useRef()
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <>
      <section className="section section-contact" id="contact" ref={ref}>
        <div className="container">
          <motion.span
            className="sec-label"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            04 / CONTACT
          </motion.span>

          <div className="contact-grid">
            <motion.h2
              className="contact-title"
              initial={{ opacity: 0, y: 36 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              LET'S BUILD<br />SOMETHING<br /><em>GREAT.</em>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 32 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.85, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="contact-desc">
                Always open to new projects, creative ideas, and opportunities
                to collaborate on something meaningful. Let's talk.
              </p>
              <div className="contact-panel">
                {links.map(({ key, label, href }) => (
                  <a className="c-row" href={href} key={key} id={`cl${key}`}>
                    <span className="c-k">{key}</span>
                    <span className="c-v">
                      {label}
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
                        <path d="M7 17L17 7M7 7h10v10" />
                      </svg>
                    </span>
                  </a>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container footer-inner">
          <span>© 2026 AMRITANSH</span>
          <span>MANDI, HP, INDIA</span>
          <span>BUILT WITH THREE.JS + REACT</span>
        </div>
      </footer>
    </>
  )
}
