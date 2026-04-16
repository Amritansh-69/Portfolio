import { useEffect, useRef, useState } from 'react'

export default function Nav() {
  const [stuck, setStuck]   = useState(false)
  const [open, setOpen]     = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => {
      setStuck(window.scrollY > 60)
      const ids = ['about', 'work', 'skills', 'contact']
      let curr = ''
      ids.forEach(id => {
        const el = document.getElementById(id)
        if (el && window.scrollY >= el.offsetTop - 350) curr = id
      })
      setActive(curr)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id) => {
    setOpen(false)
    document.body.style.overflow = ''
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  const toggleMenu = () => {
    setOpen(o => {
      document.body.style.overflow = !o ? 'hidden' : ''
      return !o
    })
  }

  const links = ['about', 'work', 'skills', 'contact']

  return (
    <>
      <header className={`nav${stuck ? ' stuck' : ''}`}>
        <a href="#" className="nav-logo">
          AMRITANSH<span>.</span>
        </a>

        <nav className="nav-links">
          {links.map(l => (
            <button
              key={l}
              className={`nav-link${active === l ? ' active' : ''}`}
              onClick={() => scrollTo(l)}
            >
              {l.toUpperCase()}
            </button>
          ))}
        </nav>

        <button
          className={`nav-ham${open ? ' open' : ''}`}
          onClick={toggleMenu}
          aria-label="Menu"
        >
          <span /><span />
        </button>
      </header>

      <div className={`mob-menu${open ? ' open' : ''}`}>
        {links.map(l => (
          <button key={l} className="mob-link" onClick={() => scrollTo(l)}>
            {l.toUpperCase()}
          </button>
        ))}
      </div>
    </>
  )
}
