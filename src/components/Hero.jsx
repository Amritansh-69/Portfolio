import { useRef, Suspense } from 'react'
import { motion } from 'framer-motion'
import Scene3D from './Scene3D'

const up = (d = 0) => ({
  hidden:  { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: d } },
})

export default function Hero() {
  const mouseRef = useRef({ x: 0, y: 0 })

  const handleMouseMove = (e) => {
    mouseRef.current.x = (e.clientX / window.innerWidth)  * 2 - 1
    mouseRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1
  }

  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section className="hero" onMouseMove={handleMouseMove} id="hero">

      {/* ── Left ── */}
      <div className="hero-left">
        <motion.div
          className="hero-tag"
          variants={up(0.05)} initial="hidden" animate="visible"
        >
          <span className="tag-dot" />
          Available for projects
        </motion.div>

        <motion.h1
          className="hero-h1"
          variants={up(0.15)} initial="hidden" animate="visible"
        >
          <span>CREATIVE</span>
          <span className="hl">ENGINEER</span>
          <span>&amp; GAME</span>
          <span>DEVELOPER.</span>
        </motion.h1>

        <motion.p
          className="hero-sub"
          variants={up(0.3)} initial="hidden" animate="visible"
        >
          Building interactive games, intelligent systems,<br />
          and creative software. Based in Mandi, India.
        </motion.p>

        <motion.div
          className="hero-btns"
          variants={up(0.42)} initial="hidden" animate="visible"
        >
          <button className="btn-fill" id="heroBtnWork" onClick={() => scrollTo('work')}>
            SEE WORK
          </button>
          <button className="btn-line" id="heroBtnContact" onClick={() => scrollTo('contact')}>
            GET IN TOUCH
          </button>
        </motion.div>
      </div>

      {/* ── Right — 3D Canvas ── */}
      <div className="hero-right">
        <Suspense fallback={null}>
          <Scene3D mouseRef={mouseRef} />
        </Suspense>
      </div>

      {/* Scroll cue */}
      <div className="scroll-cue" aria-hidden="true">
        <div className="scroll-cue-line" />
        <span>SCROLL</span>
      </div>
    </section>
  )
}
