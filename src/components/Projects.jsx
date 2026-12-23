import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import SectionHead from './SectionHead'
import { projects } from '../data'
import { useI18n } from '../i18n'

const AUTO_MS = 5000

function Shot({ p }) {
  const { t } = useI18n()
  const [bad, setBad] = useState(false)

  const href = p.live || p.github
  const url = (href || t('projects.soonLink')).replace(/^https?:\/\//, '')

  const view = (!p.image || bad)
    ? <div className="pthumb-empty">{p.name}</div>
    : (
      <img
        src={p.image}
        alt={t('projects.shot', { name: p.name })}
        loading="lazy"
        draggable="false"
        onError={() => setBad(true)}
      />
    )

  const frame = (
    <div className="mini">
      <div className="mini-bar">
        <span className="mini-dots" aria-hidden="true">
          <i /><i /><i />
        </span>

        <span className="mini-url">
          <i className="fa-solid fa-lock" aria-hidden="true" />
          {url}
        </span>
      </div>

      <div className="mini-view">{view}</div>
    </div>
  )

  return href
    ? (
      <a
        className="pthumb"
        href={href}
        target="_blank"
        rel="noreferrer"
        aria-label={`${url}, ${p.name}`}
      >
        {frame}
      </a>
    )
    : <div className="pthumb">{frame}</div>
}

function PLink({ href, icon, label, soon }) {
  return href
    ? (
      <a href={href} target="_blank" rel="noreferrer">
        <i className={icon} aria-hidden="true" />
        {label}
      </a>
    )
    : (
      <span className="off" title={soon}>
        <i className={icon} aria-hidden="true" />
        {label}
        <span className="sr-only"> ({soon})</span>
      </span>
    )
}

// Video modal: opens only when the user clicks Live Demo.
function VideoModal({ project, onClose }) {
  const { t } = useI18n()
  const videoRef = useRef(null)

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow

      if (videoRef.current) {
        videoRef.current.pause()
      }
    }
  }, [onClose])

  return (
    <motion.div
      className="video-modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      role="presentation"
    >
      <motion.div
        className="video-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="video-modal-title"
        initial={{ opacity: 0, scale: 0.94, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 20 }}
        transition={{ duration: 0.25 }}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="video-modal-header">
          <div>
            <span className="video-modal-label">
              {t('projects.demo', undefined, 'Project demonstration')}
            </span>
            <h2 id="video-modal-title">{project.name}</h2>
          </div>

          <button
            type="button"
            className="video-modal-close"
            onClick={onClose}
            aria-label={t('projects.closeVideo', undefined, 'Close video')}
            title={t('projects.closeVideo', undefined, 'Close video')}
          >
            <i className="fa-solid fa-xmark" aria-hidden="true" />
          </button>
        </div>

        <div className="video-modal-content">
          <video
            ref={videoRef}
            className="video-modal-player"
            controls
            autoPlay
            playsInline
            preload="metadata"
            poster={project.image}
          >
            <source src={project.demoVideo} type="video/mp4" />
            Your browser does not support HTML video.
          </video>
        </div>

        <p className="video-modal-description">
          {t(
            ['projects', 'items', project.name, 'description'],
            undefined,
            project.description
          )}
        </p>
      </motion.div>
    </motion.div>
  )
}

export default function Projects() {
  const { t } = useI18n()
  const reduce = useReducedMotion()

  const gridRef = useRef(null)
  const lock = useRef(false)

  const [filter, setFilter] = useState('all')
  const [flash, setFlash] = useState(null)
  const [idx, setIdx] = useState(0)
  const [paused, setPaused] = useState(false)
  const [held, setHeld] = useState(false)
  const [videoProject, setVideoProject] = useState(null)

  const [perView, setPerView] = useState(() => {
    if (window.matchMedia('(max-width: 640px)').matches) return 1
    if (window.matchMedia('(max-width: 1100px)').matches) return 2
    return 4
  })

  const head = t('projects.head', undefined, ['', ''])

  const cats = useMemo(
    () => [...new Set(projects.map((p) => p.category))],
    []
  )

  const catLabel = (cat) => {
    const project = projects.find((p) => p.category === cat)

    return project
      ? t(['projects', 'items', project.name, 'category'], undefined, cat)
      : cat
  }

  const shown = filter === 'all'
    ? projects
    : projects.filter((p) => p.category === filter)

  const pageCount = Math.ceil(shown.length / perView)
  // Phones show a plain vertical list: no sliding or auto-advance.
  const hasSlides = perView > 1 && shown.length > perView

  // Responsive layout: 4 desktop, 2 tablet, 1 phone.
  useEffect(() => {
    const phoneQuery = window.matchMedia('(max-width: 640px)')
    const tabletQuery = window.matchMedia('(max-width: 1100px)')

    const updateLayout = () => {
      setPerView(
        phoneQuery.matches ? 1 : tabletQuery.matches ? 2 : 4
      )
    }

    updateLayout()

    phoneQuery.addEventListener('change', updateLayout)
    tabletQuery.addEventListener('change', updateLayout)

    return () => {
      phoneQuery.removeEventListener('change', updateLayout)
      tabletQuery.removeEventListener('change', updateLayout)
    }
  }, [])

  const getPageWidth = () => gridRef.current?.clientWidth || 0

  const onScroll = () => {
    if (lock.current) return

    const width = getPageWidth()
    if (!width) return

    const next = Math.round(gridRef.current.scrollLeft / width)

    setIdx(Math.min(Math.max(next, 0), Math.max(pageCount - 1, 0)))
  }

  const goTo = (page) => {
    const el = gridRef.current
    if (!el || !pageCount) return

    const target = ((page % pageCount) + pageCount) % pageCount

    lock.current = true

    el.scrollTo({
      left: target * getPageWidth(),
      behavior: reduce ? 'auto' : 'smooth',
    })

    setIdx(target)

    window.setTimeout(() => {
      lock.current = false
    }, 700)
  }

  // Automatically advance only when the carousel is not paused,
  // held, or displaying a video modal.
  const auto = !reduce && !paused && !held && !videoProject && hasSlides

  useEffect(() => {
    if (!auto) return

    const timer = window.setTimeout(() => {
      goTo(idx + 1)
    }, AUTO_MS)

    return () => window.clearTimeout(timer)
  }, [auto, idx, pageCount])

  // Reset when the category or screen size changes.
  useEffect(() => {
    if (gridRef.current) {
      gridRef.current.scrollTo({ left: 0, behavior: 'auto' })
    }

    setIdx(0)
  }, [filter, perView])

  // Allow Skills section to navigate to a related project.
  useEffect(() => {
    const onShow = (e) => {
      const projectIndex = projects.findIndex(
        (p) => p.name === e.detail
      )

      if (projectIndex < 0) return

      setFilter('all')
      setFlash(e.detail)

      window.setTimeout(() => setFlash(null), 1800)

      window.setTimeout(() => {
        if (perView === 1) {
          gridRef.current
            ?.querySelectorAll('.pcard')[projectIndex]
            ?.scrollIntoView({ block: 'center' })
        } else {
          goTo(Math.floor(projectIndex / perView))
        }
      }, 100)
    }

    window.addEventListener('show-project', onShow)

    return () => window.removeEventListener('show-project', onShow)
  }, [perView, pageCount])

  // Highlight projects visible in the carousel.
  useEffect(() => {
    const root = gridRef.current
    if (!root) return

    const els = root.querySelectorAll('.pcard')

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle(
            'in-focus',
            entry.isIntersecting
          )
        })
      },
      {
        root,
        threshold: 0.55,
      }
    )

    els.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [filter, perView])

  return (
    <section id="projects" className="section wrap">
      <SectionHead
        eyebrow={t('nav.projects')}
        title={head[0]}
        dim={head[1]}
      >
        {cats.length > 1 && (
          <div
            className="proj-filters"
            role="group"
            aria-label={t('projects.title')}
          >
            <button
              aria-pressed={filter === 'all'}
              onClick={() => setFilter('all')}
            >
              {t('projects.all')}
              <small>{projects.length}</small>
            </button>

            {cats.map((category) => (
              <button
                key={category}
                aria-pressed={filter === category}
                onClick={() => setFilter(category)}
              >
                {catLabel(category)}
                <small>
                  {projects.filter((p) => p.category === category).length}
                </small>
              </button>
            ))}
          </div>
        )}
      </SectionHead>

      <div
        className="proj-grid"
        ref={gridRef}
        onScroll={onScroll}
        onTouchStart={() => setHeld(true)}
        onTouchEnd={() => setHeld(false)}
        onTouchCancel={() => setHeld(false)}
        onMouseEnter={() => setHeld(true)}
        onMouseLeave={() => setHeld(false)}
      >
        <AnimatePresence mode="popLayout">
          {shown.map((p, k) => (
            <motion.article
              layout
              key={p.name}
              className={`pcard${flash === p.name ? ' flash' : ''}`}
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{
                once: true,
                margin: '0px 0px -8% 0px',
              }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{
                duration: 0.5,
                delay: (k % perView) * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <Shot p={p} />

              <div className="pbody">
                <span className="pdom">
                  {t(
                    ['projects', 'items', p.name, 'category'],
                    undefined,
                    p.category
                  )}
                </span>

                <h3>{p.name}</h3>

                <p>
                  {t(
                    ['projects', 'items', p.name, 'description'],
                    undefined,
                    p.description
                  )}
                </p>

                {p.tech?.length > 0 && (
                  <ul className="chips small">
                    {p.tech.slice(0, 4).map((tech) => (
                      <li key={tech}>{tech}</li>
                    ))}
                  </ul>
                )}

                <div className="plinks">
                  <PLink
                    href={p.github}
                    icon="fa-brands fa-github"
                    label={t('projects.github')}
                    soon={t('projects.soon')}
                  />

                  <PLink
                    href={p.live}
                    icon="fa-solid fa-arrow-up-right-from-square"
                    label={t('projects.live')}
                    soon={t('projects.soon')}
                  />

                  {p.demoVideo && (
                    <button
                      type="button"
                      className="project-demo-button"
                      onClick={() => setVideoProject(p)}
                    >
                      <i className="fa-solid fa-circle-play" aria-hidden="true" />
                      {t('projects.demo', undefined, 'Live Demo')}
                    </button>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>

      {/* Dots and pause control only. No previous/next arrows. */}
      {hasSlides && (
        <>
          <div className="proj-nav">
            <div className="proj-dots">
              {Array.from({ length: pageCount }, (_, page) => (
                <button
                  key={page}
                  aria-current={page === idx}
                  aria-label={`${t('projects.title')} ${page + 1}`}
                  onClick={() => {
                    setPaused(true)
                    goTo(page)
                  }}
                />
              ))}
            </div>

            {!reduce && (
              <button
                className="round"
                onClick={() => setPaused((value) => !value)}
                aria-label={
                  paused
                    ? t('projects.resume')
                    : t('projects.pause')
                }
                title={
                  paused
                    ? t('projects.resume')
                    : t('projects.pause')
                }
              >
                <i
                  className={`fa-solid ${paused ? 'fa-play' : 'fa-pause'}`}
                  aria-hidden="true"
                />
              </button>
            )}
          </div>

          {!reduce && (
            <div className="proj-bar" aria-hidden="true">
              <i
                key={idx}
                className={held || paused ? 'paused' : ''}
                style={{ animationDuration: `${AUTO_MS}ms` }}
              />
            </div>
          )}
        </>
      )}

      {/* Video player appears only after clicking Live Demo. */}
      <AnimatePresence>
        {videoProject && (
          <VideoModal
            project={videoProject}
            onClose={() => setVideoProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  )
}
