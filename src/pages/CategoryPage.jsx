import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { categories, projects } from '../data'
import Cursor from '../components/Cursor'
import Nav    from '../components/Nav'

const slugMap = { '3d': 1, games: 2, web: 3 }

/* ── Shared animation variants ── */
const fadeUp = {
  hidden:  { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] } },
}
const stagger     = { visible: { transition: { staggerChildren: 0.1 } } }
const cardStagger = { visible: { transition: { staggerChildren: 0.1, delayChildren: 0.5 } } }
const cardAnim    = {
  hidden:  { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] } },
}

/* ──────────────────────────────────────────────────────
   3D PAGE — special layout
────────────────────────────────────────────────────── */

// ArtStation SVG logo mark
function ArtStationIcon() {
  return (
    <svg className="as-logo" viewBox="0 0 24 24" fill="currentColor">
      <path d="M0 17.723l2.027 3.505h.001a2.424 2.424 0 0 0 2.164 1.333h13.457l-2.792-4.838H0zm24 .025c0-.484-.143-.935-.388-1.314L15.728 2.033A2.424 2.424 0 0 0 13.573.5H11.48l9.535 16.498 1.99 3.44A2.4 2.4 0 0 0 24 17.748zm-19.886-3.65a2.424 2.424 0 0 1 2.164-1.333h8.375L9.177 4.648 2.286 17.074z"/>
    </svg>
  )
}

const GALLERY_IMAGES = [
  '/3d/6.png',
  '/3d/1.png',
  '/3d/2.png',
  '/3d/3.png',
  '/3d/4.png',
  '/3d/5.png',
]

function ThreeDContent() {
  return (
    <motion.div
      className="cat-page-content td-layout"
      variants={cardStagger}
      initial="hidden"
      animate="visible"
    >
      {/* ── ArtStation panel ── */}
      <motion.a
        className="as-panel"
        href="https://www.artstation.com/amritansh"   /* ← replace with your profile URL */
        target="_blank"
        rel="noopener noreferrer"
        variants={cardAnim}
        whileHover={{ y: -4 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Glow */}
        <div className="as-panel-glow" />

        {/* Left: copy */}
        <div className="as-panel-body">
          <span className="as-panel-eyebrow">All 3D work lives here</span>
          <h2 className="as-panel-title">Explore on ArtStation</h2>
          <p className="as-panel-desc">
            Character rigs, environment assets, motion graphics, and game-ready
            meshes — the full collection is on my ArtStation profile.
          </p>
          <div className="as-panel-cta">
            <span>Open ArtStation</span>
            <svg viewBox="0 0 24 24" fill="none" strokeWidth={1.6}>
              <path d="M5 12h14M15 8l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>

        {/* Right: logo */}
        <div className="as-panel-logo-wrap">
          <ArtStationIcon />
        </div>
      </motion.a>

      {/* ── Photo showcase card ── */}
      <motion.div className="td-gallery-card" variants={cardAnim}>
        <div className="td-gallery-head">
          <span className="sec-label" style={{ marginBottom: 0 }}>WORK SAMPLES</span>
          <span className="td-gallery-hint">Recent 3D renders</span>
        </div>
        <div className="td-gallery-grid">
          {GALLERY_IMAGES.map((src, i) => (
            <div className="td-photo-slot" key={i}>
              <img src={src} alt={`3D work sample ${i + 1}`} className="td-photo-img" />
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  )
}

/* ──────────────────────────────────────────────────────
   GAMES / WEB — project card + modal
────────────────────────────────────────────────────── */
const PHOTO_COUNT = 3

function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const h = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [onClose])

  return (
    <AnimatePresence>
      <motion.div
        className="modal-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        onClick={onClose}
      >
        <motion.div
          className="modal-panel"
          initial={{ opacity: 0, y: 60, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 40, scale: 0.97 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="modal-head">
            <div className="modal-head-left">
              <span className="modal-icon">{project.icon}</span>
              <div>
                <span className="modal-num">{project.num} — {project.year}</span>
                <h2 className="modal-title">{project.name.toUpperCase()}</h2>
              </div>
            </div>
            <button className="modal-close" onClick={onClose} aria-label="Close">
              <svg viewBox="0 0 24 24" fill="none" strokeWidth={1.6}>
                <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>

          <p className="modal-desc">{project.desc}</p>

          <div className="proj-tags modal-tags">
            {project.tags.map((t) => <span key={t}>{t}</span>)}
          </div>

          <div className="modal-divider" />

          <p className="modal-photos-label">PHOTOS</p>
          <div className="modal-photo-grid">
            {project.photos && project.photos.length > 0 ? (
              project.photos.map((src, i) => (
                <div className="modal-photo-slot has-photo" key={i}>
                  <img src={src} alt={`${project.name} snapshot ${i + 1}`} className="modal-photo-img" />
                </div>
              ))
            ) : (
              Array.from({ length: PHOTO_COUNT }).map((_, i) => (
                <div className="modal-photo-slot" key={i}>
                  <svg className="modal-photo-icon" viewBox="0 0 24 24" fill="none" strokeWidth={1}>
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <circle cx="8.5" cy="8.5" r="1.5" />
                    <path d="M21 15l-5-5L5 21" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span className="modal-photo-hint">Photo coming soon</span>
                </div>
              ))
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

function ProjectCard({ project }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <motion.article
        className="pj-card-big"
        variants={cardAnim}
        onClick={() => setOpen(true)}
        whileHover={{ y: -6 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      >
        <span className="pj-big-num">{project.num}</span>
        <span className="pj-big-icon">{project.icon}</span>
        <h2 className="pj-big-name">{project.name.toUpperCase()}</h2>
        <p className="pj-big-desc">{project.desc}</p>
        <div className="proj-tags pj-big-tags">
          {project.tags.map((t) => <span key={t}>{t}</span>)}
        </div>
        <div className="pj-big-cta">
          <span>View Photos</span>
          <svg viewBox="0 0 24 24" fill="none" strokeWidth={1.6}>
            <path d="M5 12h14M15 8l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <span className="pj-big-year">{project.year}</span>
        <div className="pj-big-glow" />
      </motion.article>

      <AnimatePresence>
        {open && <ProjectModal project={project} onClose={() => setOpen(false)} />}
      </AnimatePresence>
    </>
  )
}

function ProjectsContent({ catId }) {
  const catProjects = projects.filter((p) => p.categoryId === catId)
  return (
    <motion.div
      className="cat-page-content"
      variants={cardStagger}
      initial="hidden"
      animate="visible"
    >
      <motion.p className="pj-grid-label" variants={fadeUp}>
        {catProjects.length} Project{catProjects.length !== 1 ? 's' : ''} — tap a card to view
      </motion.p>
      <div className="pj-grid-big">
        {catProjects.map((p) => (
          <ProjectCard key={p.id} project={p} />
        ))}
      </div>
    </motion.div>
  )
}

/* ──────────────────────────────────────────────────────
   MAIN PAGE
────────────────────────────────────────────────────── */
export default function CategoryPage({ slug }) {
  const navigate = useNavigate()
  const catId    = slugMap[slug]
  const cat      = categories.find((c) => c.id === catId)

  useEffect(() => { window.scrollTo(0, 0) }, [slug])
  if (!cat) return null

  return (
    <>
      <Cursor />
      <Nav />
      <main className="cat-page">

        <motion.button
          className="cat-page-back"
          onClick={() => navigate('/#work')}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <svg viewBox="0 0 24 24" fill="none" strokeWidth={1.8}>
            <path d="M19 12H5M9 16l-4-4 4-4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Back
        </motion.button>

        <motion.div
          className="cat-page-header"
          variants={stagger}
          initial="hidden"
          animate="visible"
        >
          <motion.span className="sec-label cat-page-label" variants={fadeUp}>
            {cat.num} / {cat.label}
          </motion.span>
          <motion.h1 className="cat-page-title" variants={fadeUp}>
            {cat.title.toUpperCase()}
          </motion.h1>
          <motion.p className="cat-page-desc" variants={fadeUp}>
            {cat.desc}
          </motion.p>
          <motion.div className="proj-tags cat-page-tags" variants={fadeUp}>
            {cat.tags.map((t) => <span key={t}>{t}</span>)}
          </motion.div>
        </motion.div>

        <motion.div
          className="cat-page-divider"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.9, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        />

        {/* Render different content per category */}
        {slug === '3d'
          ? <ThreeDContent />
          : <ProjectsContent catId={catId} />
        }

      </main>
    </>
  )
}
