import { useRef, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'

const fadeUp = {
  hidden:  { opacity: 0, y: 32 },
  visible: (i) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: i * 0.1 },
  }),
}

function Counter({ to }) {
  const elRef  = useRef(null)
  const inView = useInView(elRef, { once: true, margin: '-80px' })

  useEffect(() => {
    if (!inView || !elRef.current) return
    const el = elRef.current
    let v = 0
    const tick = () => {
      v = Math.min(v + Math.ceil(to / 50), to)
      el.textContent = v < to ? String(v) : to + '+'
      if (v < to) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, [inView, to])

  return <span className="stat-n" ref={elRef}>0</span>
}

export default function About() {
  const ref    = useRef()
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const meta = [
    ['STATUS',   'Available', true],
    ['LOCATION', 'Mandi, HP, India', false],
    ['DEGREE',   'B.E. Computer Science', false],
    ['COLLEGE',  'Chitkara University', false],
  ]

  return (
    <section className="section" id="about" ref={ref}>
      <div className="container">
        <motion.span
          className="sec-label"
          custom={0} variants={fadeUp} initial="hidden" animate={inView ? 'visible' : 'hidden'}
        >
          01 / ABOUT
        </motion.span>

        <div className="about-grid">
          <div>
            <motion.h2
              className="sec-title"
              custom={1} variants={fadeUp} initial="hidden" animate={inView ? 'visible' : 'hidden'}
            >
              A bit about<br /><em>me.</em>
            </motion.h2>

            <motion.p
              className="body-p"
              custom={2} variants={fadeUp} initial="hidden" animate={inView ? 'visible' : 'hidden'}
            >
              I'm a Computer Science student at Chitkara University with a deep
              curiosity for how things work at the intersection of creativity and
              technology. Whether it's developing interactive games, crafting 3D
              worlds, or building intelligent systems — I'm driven by turning ideas
              into experiences.
            </motion.p>

            <motion.p
              className="body-p"
              custom={3} variants={fadeUp} initial="hidden" animate={inView ? 'visible' : 'hidden'}
            >
              Currently based in Mandi, Himachal Pradesh, India. Always open to
              meaningful projects and genuine collaborations.
            </motion.p>

            <motion.div
              className="meta-list"
              custom={4} variants={fadeUp} initial="hidden" animate={inView ? 'visible' : 'hidden'}
            >
              {meta.map(([k, v, accent]) => (
                <div className="meta-item" key={k}>
                  <span className="meta-key">{k}</span>
                  <span className={`meta-val${accent ? ' av' : ''}`}>{v}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Stats */}
          <motion.div
            className="stats-col"
            custom={2} variants={fadeUp} initial="hidden" animate={inView ? 'visible' : 'hidden'}
          >
            {[
              { n: 5,  l: 'Projects' },
              { n: 3,  l: 'Years coding' },
              { n: 10, l: 'Technologies' },
            ].map(({ n, l }) => (
              <div className="stat-box" key={l}>
                <Counter to={n} />
                <span className="stat-l">{l}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
