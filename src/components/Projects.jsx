import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import SectionHead from './SectionHead'
import { projects } from '../data'
import { useI18n } from '../i18n'

const AUTO_MS = 5000

// The screenshot sits inside a small browser window, like a website preview.
function Shot({ p }) {
  const { t } = useI18n()
  const [bad, setBad] = useState(false)
  const href = p.live || p.github
  const url = (href || t('projects.soonLink')).replace(/^https?:\/\//, '')
  const view = (!p.image || bad)
    ? <div className="pthumb-empty">{p.name}</div>
    : <img src={p.image} alt={t('projects.shot', { name: p.name })} loading="lazy" draggable="false" onError={() => setBad(true)} />
  const frame = (
    <div className="mini">
      <div className="mini-bar">
        <span className="mini-dots" aria-hidden="true"><i /><i /><i /></span>
        <span className="mini-url"><i className="fa-solid fa-lock" aria-hidden="true" />{url}</span>
      </div>
      <div className="mini-view">{view}</div>
    </div>
  )
  return href
    ? <a className="pthumb" href={href} target="_blank" rel="noreferrer" aria-label={p.name}>{frame}</a>
    : <div className="pthumb">{frame}</div>
}

function PLink({ href, icon, label, soon }) {
  return href
    ? <a href={href} target="_blank" rel="noreferrer"><i className={icon} aria-hidden="true" />{label}</a>
    : <span className="off" title={soon}><i className={icon} aria-hidden="true" />{label}<span className="sr-only"> ({soon})</span></span>
}

export default function Projects() {
  const { t } = useI18n()
  const reduce = useReducedMotion()
  const gridRef = useRef(null)
  const lock = useRef(false)
  const [filter, setFilter] = useState('all')
  const [flash, setFlash] = useState(null)
  const [idx, setIdx] = useState(0)          // current slide on phones
  const [paused, setPaused] = useState(false) // paused with the button
  const [held, setHeld] = useState(false)     // a finger is on the slideshow
  const [phone, setPhone] = useState(() => window.matchMedia('(max-width: 640px)').matches)

  const head = t('projects.head', undefined, ['', ''])
  const cats = useMemo(() => [...new Set(projects.map((p) => p.category))], [])
  const catLabel = (cat) => t(['projects', 'items', projects.find((p) => p.category === cat).name, 'category'], undefined, cat)
  const shown = filter === 'all' ? projects : projects.filter((p) => p.category === filter)

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 640px)')
    const on = () => setPhone(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])

  // Phone slideshow: width of one slide plus the gap.
  const step = () => {
    const el = gridRef.current
    const first = el && el.firstElementChild
    if (!first) return 0
    return first.getBoundingClientRect().width + (parseFloat(getComputedStyle(el).columnGap) || 0)
  }
  const onScroll = () => {
    if (lock.current) return
    const s = step()
    if (!s) return
    setIdx(Math.min(Math.round(gridRef.current.scrollLeft / s), shown.length - 1))
  }
  const goTo = (k) => {
    const el = gridRef.current
    const n = shown.length
    if (!el || !n) return
    const target = ((k % n) + n) % n // wraps around at both ends
    lock.current = true
    window.setTimeout(() => { lock.current = false }, 700)
    el.scrollTo({ left: target * step(), behavior: reduce ? 'auto' : 'smooth' })
    setIdx(target)
  }

  // Auto-advance on phones, unless paused, touched, or the visitor prefers reduced motion.
  const auto = phone && !reduce && !paused && !held && shown.length > 1
  useEffect(() => {
    if (!auto) return
    const timer = setTimeout(() => goTo(idx + 1), AUTO_MS)
    return () => clearTimeout(timer)
  }, [auto, idx, shown.length])

  // Changing the filter starts again from the first slide.
  useEffect(() => {
    if (gridRef.current) gridRef.current.scrollTo({ left: 0 })
    setIdx(0)
  }, [filter])

  // A skill in the Skills section can point at a project: show all, highlight it, and slide to it on phones.
  useEffect(() => {
    const onShow = (e) => {
      setFilter('all')
      setFlash(e.detail)
      window.setTimeout(() => setFlash(null), 1800)
      const k = projects.findIndex((p) => p.name === e.detail)
      if (k >= 0) window.setTimeout(() => goTo(k), 60)
    }
    window.addEventListener('show-project', onShow)
    return () => window.removeEventListener('show-project', onShow)
  }, [])

  // Scroll focus: a project crossing the middle of the screen gets the same look as hovering it.
  useEffect(() => {
    const els = document.querySelectorAll('#projects .pcard')
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.classList.toggle('in-focus', e.isIntersecting)),
      { rootMargin: '-38% 0px -38% 0px' }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [filter])

  return (
    <section id="projects" className="section wrap">
      <SectionHead eyebrow={t('nav.projects')} title={head[0]} dim={head[1]}>
        {cats.length > 1 && (
          <div className="proj-filters" role="group" aria-label={t('projects.title')}>
            <button aria-pressed={filter === 'all'} onClick={() => setFilter('all')}>{t('projects.all')}<small>{projects.length}</small></button>
            {cats.map((c) => (
              <button key={c} aria-pressed={filter === c} onClick={() => setFilter(c)}>
                {catLabel(c)}<small>{projects.filter((p) => p.category === c).length}</small>
              </button>
            ))}
          </div>
        )}
      </SectionHead>

      <div
        className="proj-grid" ref={gridRef} onScroll={onScroll}
        onTouchStart={() => setHeld(true)} onTouchEnd={() => setHeld(false)} onTouchCancel={() => setHeld(false)}
      >
        <AnimatePresence mode="popLayout">
          {shown.map((p, k) => (
            <motion.article
              layout key={p.name} className={`pcard${flash === p.name ? ' flash' : ''}`}
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '0px 0px -8% 0px' }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.5, delay: k * 0.06, ease: [0.22, 1, 0.36, 1] }}
            >
              <Shot p={p} />
              <div className="pbody">
                <span className="pdom">{t(['projects', 'items', p.name, 'category'], undefined, p.category)}</span>
                <h3>{p.name}</h3>
                <p>{t(['projects', 'items', p.name, 'description'], undefined, p.description)}</p>
                {p.tech?.length > 0 && <ul className="chips small">{p.tech.slice(0, 4).map((x) => <li key={x}>{x}</li>)}</ul>}
                <div className="plinks">
                  <PLink href={p.github} icon="fa-brands fa-github" label={t('projects.github')} soon={t('projects.soon')} />
                  <PLink href={p.live} icon="fa-solid fa-arrow-up-right-from-square" label={t('projects.live')} soon={t('projects.soon')} />
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>

      {/* slideshow controls: only visible on phones */}
      {shown.length > 1 && (
        <>
          <div className="proj-nav">
            <button className="round" onClick={() => goTo(idx - 1)} aria-label={t('projects.prev')}><i className="fa-solid fa-chevron-left" aria-hidden="true" /></button>
            <div className="proj-dots">
              {shown.map((p, k) => <button key={p.name} aria-current={k === idx} aria-label={p.name} onClick={() => goTo(k)} />)}
            </div>
            <div className="proj-end">
              {!reduce && (
                <button className="round" onClick={() => setPaused(!paused)} aria-label={paused ? t('projects.resume') : t('projects.pause')}>
                  <i className={`fa-solid ${paused ? 'fa-play' : 'fa-pause'}`} aria-hidden="true" />
                </button>
              )}
              <button className="round" onClick={() => goTo(idx + 1)} aria-label={t('projects.next')}><i className="fa-solid fa-chevron-right" aria-hidden="true" /></button>
            </div>
          </div>
          {!reduce && (
            <div className="proj-bar" aria-hidden="true">
              <i key={idx} className={held || paused ? 'paused' : ''} style={{ animationDuration: `${AUTO_MS}ms` }} />
            </div>
          )}
        </>
      )}
    </section>
  )
}