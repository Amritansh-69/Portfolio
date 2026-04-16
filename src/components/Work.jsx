import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { categories } from '../data'

export default function Work() {
  const ref       = useRef()
  const inView    = useInView(ref, { once: true, margin: '-80px' })
  const scrollRef = useRef()
  const navigate  = useNavigate()
  const dragged   = useRef(false)

  // Drag-to-scroll + wheel → horizontal
  useEffect(() => {
    const el = scrollRef.current
    if (!el) return

    // Mouse drag
    let isDown = false, startX = 0, scrollLeft = 0
    const down = (e) => {
      isDown = true
      dragged.current = false
      el.classList.add('dragging')
      startX     = e.pageX - el.offsetLeft
      scrollLeft = el.scrollLeft
    }
    const up   = () => { isDown = false; el.classList.remove('dragging') }
    const move = (e) => {
      if (!isDown) return
      e.preventDefault()
      const x = e.pageX - el.offsetLeft
      const walk = x - startX
      if (Math.abs(walk) > 5) dragged.current = true
      el.scrollLeft = scrollLeft - walk * 1.4
    }

    // Touch drag
    let touchStartX = 0, touchScrollLeft = 0
    const touchStart = (e) => { touchStartX = e.touches[0].pageX; touchScrollLeft = el.scrollLeft }
    const touchMove  = (e) => { el.scrollLeft = touchScrollLeft + (touchStartX - e.touches[0].pageX) }

    // Wheel → horizontal
    const wheel = (e) => {
      e.preventDefault()
      e.stopPropagation()
      el.scrollLeft += e.deltaY !== 0 ? e.deltaY : e.deltaX
    }

    el.addEventListener('mousedown',  down)
    el.addEventListener('mouseleave', up)
    el.addEventListener('mouseup',    up)
    el.addEventListener('mousemove',  move)
    el.addEventListener('touchstart', touchStart, { passive: true })
    el.addEventListener('touchmove',  touchMove,  { passive: true })
    el.addEventListener('wheel',      wheel,      { passive: false })

    return () => {
      el.removeEventListener('mousedown',  down)
      el.removeEventListener('mouseleave', up)
      el.removeEventListener('mouseup',    up)
      el.removeEventListener('mousemove',  move)
      el.removeEventListener('touchstart', touchStart)
      el.removeEventListener('touchmove',  touchMove)
      el.removeEventListener('wheel',      wheel)
    }
  }, [])

  return (
    <section className="section" id="work" ref={ref}>
      <div className="container">

        {/* Header row */}
        <div className="work-intro">
          <div>
            <motion.span
              className="sec-label"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              02 / WORK
            </motion.span>
            <motion.h2
              className="sec-title"
              style={{ marginBottom: 0 }}
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <em>Projects.</em>
            </motion.h2>
          </div>

          <motion.div
            className="work-hint"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <svg viewBox="0 0 24 24" fill="none" strokeWidth={1.5}>
              <path d="M5 12h14M15 8l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            DRAG TO SCROLL
          </motion.div>
        </div>

        {/* Scrollable category cards */}
        <motion.div
          className="work-scroll"
          ref={scrollRef}
          data-lenis-prevent
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.85, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
        >
          {categories.map((cat) => (
            <div
              className="cat-card"
              key={cat.id}
              id={`cat${cat.id}`}
              style={{ cursor: 'pointer' }}
              onClick={() => { if (!dragged.current) navigate(cat.route) }}
            >

              {/* Top row */}
              <div className="cat-top">
                <span className="proj-num">{cat.num}</span>
                <span className="cat-label">{cat.label}</span>
              </div>

              {/* Title */}
              <h3 className="cat-title">{cat.title.toUpperCase()}</h3>

              {/* Project list */}
              <ul className="cat-proj-list">
                {cat.projects.map((p) => (
                  <li key={p} className="cat-proj-item">
                    <span className="cat-proj-dot" />
                    {p}
                  </li>
                ))}
              </ul>

              {/* Desc */}
              <p className="proj-desc">{cat.desc}</p>

              {/* Tags */}
              <div className="proj-tags">
                {cat.tags.map((t) => <span key={t}>{t}</span>)}
              </div>

              {/* CTA */}
              <div className="cat-cta">
                Explore
                <svg viewBox="0 0 24 24" fill="none" strokeWidth={1.8}>
                  <path d="M5 12h14M15 8l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>

            </div>
          ))}
        </motion.div>

      </div>
    </section>
  )
}
