import { useEffect, useState } from 'react'
import Lenis from 'lenis'
import { motion, useScroll, useSpring } from 'framer-motion'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Contact from './components/Contact'
import Projects from './components/Projects'
import CodeBackdrop from './components/CodeBackdrop'
import { About, Skills, Education } from './components/Sections'
import { profile } from './data'
import { useI18n } from './i18n'

export default function App() {
  const { t } = useI18n()
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  const [top, setTop] = useState(false)

  useEffect(() => {
    const onScroll = () => setTop(window.scrollY > 700)
    window.addEventListener('scroll', onScroll, { passive: true })
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => window.removeEventListener('scroll', onScroll)
    const lenis = new Lenis({ lerp: 0.1, anchors: true })
    let id
    const raf = (t) => { lenis.raf(t); id = requestAnimationFrame(raf) }
    id = requestAnimationFrame(raf)
    return () => { cancelAnimationFrame(id); lenis.destroy(); window.removeEventListener('scroll', onScroll) }
  }, [])

  // Scroll focus: cards that cross the middle of the screen get the same look as hovering them.
  useEffect(() => {
    const els = document.querySelectorAll('.bento, .tile, .stat')
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.classList.toggle('in-focus', e.isIntersecting)),
      { rootMargin: '-38% 0px -38% 0px' }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <>
      <CodeBackdrop />
      <motion.div className="progress" style={{ scaleX }} aria-hidden="true" />
      <Nav />
      <main>
        <Hero /><About /><Skills /><Projects /><Education /><Contact />
      </main>
      <footer className="footer wrap">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <p>{t('footer.thanks')}</p>
        <p className="foot-icons"><a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><i className="fa-brands fa-github" aria-hidden="true" /></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><i className="fa-brands fa-linkedin" aria-hidden="true" /></a></p>
      </footer>
      <a href="#home" className="to-top" data-show={top} aria-label={t('footer.top')} tabIndex={top ? 0 : -1}><i className="fa-solid fa-arrow-up" aria-hidden="true" /></a>
    </>
  )
}