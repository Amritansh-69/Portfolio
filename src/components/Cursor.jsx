import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function Cursor() {
  const [hovering, setHovering] = useState(false)

  const rawX = useMotionValue(-100)
  const rawY = useMotionValue(-100)

  const dotX = useSpring(rawX, { damping: 60, stiffness: 800, mass: 0.05 })
  const dotY = useSpring(rawY, { damping: 60, stiffness: 800, mass: 0.05 })
  const ringX = useSpring(rawX, { damping: 28, stiffness: 200, mass: 0.3 })
  const ringY = useSpring(rawY, { damping: 28, stiffness: 200, mass: 0.3 })

  useEffect(() => {
    const move = (e) => {
      rawX.set(e.clientX)
      rawY.set(e.clientY)
    }

    const addHover = () => setHovering(true)
    const rmHover  = () => setHovering(false)

    window.addEventListener('mousemove', move)
    document.querySelectorAll('a, button').forEach(el => {
      el.addEventListener('mouseenter', addHover)
      el.addEventListener('mouseleave', rmHover)
    })

    return () => {
      window.removeEventListener('mousemove', move)
    }
  }, [])

  return (
    <>
      <motion.div
        className="cur-dot"
        style={{
          x: dotX,
          y: dotY,
          translateX: '-50%',
          translateY: '-50%',
        }}
      />
      <motion.div
        className={`cur-ring${hovering ? ' hovering' : ''}`}
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
      />
    </>
  )
}
