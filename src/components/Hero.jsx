import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { profile } from '../data'
import { useI18n } from '../i18n'

const ROLE_MS = 5000
const CV_URL = '/cv.pdf' // put your CV at public/cv.pdf
const asList = (v) => (Array.isArray(v) ? v : [])

/* ---------- name: cinematic letter reveal, then splits apart on scroll ---------- */
function Letters({ text, offset, tint }) {
  const n = text.length
  return [...text].map((c, i) =>
    c === ' '
      ? <span key={i} className="sp" />
      : (
        <span key={i} className="lt" style={{
          '--i': offset + i,
          color: tint ? `color-mix(in srgb, var(--blue) ${Math.round((i / (n - 1)) * 100)}%, var(--text-strong))` : undefined,
        }}>{c}</span>
      )
  )
}

function SplitLine({ text, offset, tint, progress, dist }) {
  const left = useTransform(progress, [0, 0.8], ['0vw', `${-dist}vw`])
  const right = useTransform(progress, [0, 0.8], ['0vw', `${dist}vw`])
  const seam = useTransform(progress, [0, 0.15], [0, 1])
  return (
    <span className="line">
      <motion.span className="half hl" style={{ x: left }} aria-hidden="true"><Letters text={text} offset={offset} tint={tint} /></motion.span>
      <motion.span className="half hr" style={{ x: right }} aria-hidden="true"><Letters text={text} offset={offset} tint={tint} /></motion.span>
      <motion.i className="seam" style={{ scaleY: seam, opacity: seam }} aria-hidden="true" />
    </span>
  )
}

/* ---------- "I am a ..." with rotating titles (all titles share one grid cell, so nothing shifts) ---------- */
function Role() {
  const { t } = useI18n()
  const roles = asList(t('hero.roles', undefined, []))
  const [s, setS] = useState({ i: 0, prev: null })
  useEffect(() => {
    if (roles.length < 2) return
    const timer = setInterval(() => setS((v) => ({ i: (v.i + 1) % roles.length, prev: v.i })), ROLE_MS)
    return () => clearInterval(timer)
  }, [roles.length])
  return (
    <p className={`role${s.prev === null ? ' boot' : ''}`}>
      <span className="role-fixed">{t('hero.iAm')}</span>
      <span className="role-slot">
        {roles.map((r, k) => (
          <span key={k} className={`role-item${k === s.i ? ' on' : k === s.prev ? ' off' : ''}`} aria-hidden={k !== s.i}>
            {r.split(' ').map((w, wi, arr) => {
              const start = arr.slice(0, wi).join(' ').length + (wi ? 1 : 0)
              return (
                <span key={wi}>
                  <span className="rw">{[...w].map((c, j) => <span key={j} className="rc" style={{ '--j': start + j }}>{c}</span>)}</span>
                  {wi < arr.length - 1 ? ' ' : ''}
                </span>
              )
            })}
          </span>
        ))}
      </span>
    </p>
  )
}

/* ---------- hero ---------- */
export default function Hero() {
  const { t } = useI18n()
  const chips = asList(t('hero.chips', undefined, []))
  const cap = asList(t('hero.caption', undefined, []))
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const photoY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 60])
  const textY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -40])
  const fade = useTransform(scrollYProgress, [0.55, 0.95], [1, 0])
  const dist = reduce ? 5 : 16
  const enter = (d) => (reduce ? {} : {
    initial: { opacity: 0, y: 22 }, animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay: d, ease: [0.16, 1, 0.3, 1] },
  })

  return (
    <section id="home" ref={ref} className="hero">
      <motion.div className="hero-name" style={{ y: textY }}>
        <motion.h1 style={{ opacity: fade }} aria-label="Varney D. Fahnbulleh">
          <SplitLine text="Varney D." offset={0} progress={scrollYProgress} dist={dist} />
          <SplitLine text="Fahnbulleh" offset={9} tint progress={scrollYProgress} dist={dist} />
        </motion.h1>
      </motion.div>

      <motion.div className="hero-photo" style={{ y: photoY }}>
        <motion.div
          className="portrait"
          {...(reduce ? {} : { initial: { opacity: 0, y: 36, scale: 0.98 }, animate: { opacity: 1, y: 0, scale: 1 }, transition: { duration: 1.2, delay: 0.9, ease: [0.16, 1, 0.3, 1] } })}
        >
          <span className="ring" aria-hidden="true" />
          <figure className="photo">
            {profile.portrait
              ? <img src={profile.portrait} alt={t('hero.photoAlt', { name: profile.name })} width="880" height="1100" fetchpriority="high" />
              : <div className="photo-empty" role="img" aria-label={t('hero.photoAlt', { name: profile.name })}><b>VF</b><small>{t('hero.photoHint')}</small></div>}
            {cap.length > 1 && <figcaption className="photo-cap"><span>{cap[0]}</span><span>{cap[1]}</span></figcaption>}
          </figure>
          <ul className="fchips">
            {chips.map((c) => <li key={c} className="fchip">{c}</li>)}
          </ul>
        </motion.div>
      </motion.div>

      <motion.div className="hero-rest" style={{ y: textY }}>
        <motion.div {...enter(1.25)}><Role /></motion.div>
        <motion.p {...enter(1.45)} className="hero-intro">{t('hero.intro')}</motion.p>
        <motion.div {...enter(1.65)} className="hero-actions">
          <a className="cta cta-primary" href={CV_URL} download="Varney-D-Fahnbulleh-CV.pdf"><span>{t('hero.downloadCv')}</span><i className="fa-solid fa-download" aria-hidden="true" /></a>
          <a className="cta cta-secondary" href="#contact">{t('hero.contact')}</a>
          <span className="hero-social">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><i className="fa-brands fa-github" aria-hidden="true" /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><i className="fa-brands fa-linkedin" aria-hidden="true" /></a>
          </span>
        </motion.div>
      </motion.div>
    </section>
  )
}