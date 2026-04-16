import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { skills } from '../data'

export default function Skills() {
  const ref    = useRef()
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="section" id="skills" ref={ref}>
      <div className="container">
        <motion.span
          className="sec-label"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          03 / SKILLS
        </motion.span>

        <motion.h2
          className="sec-title"
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          My<br /><em>toolkit.</em>
        </motion.h2>

        <div className="skills-wrap">
          {skills.map((group, gi) => (
            <motion.div
              className="skill-group"
              key={group.title}
              initial={{ opacity: 0, y: 32 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.15 + gi * 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="sg-title">{group.title.toUpperCase()}</p>
              <div className="sg-items">
                {group.items.map(item => (
                  <span className="sg-item" key={item}>{item}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
