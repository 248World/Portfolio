import { useEffect, useState } from 'react'
import Lenis from 'lenis'
import { motion, useScroll, useSpring } from 'framer-motion'

import Nav from './components/Nav'
import Hero from './components/Hero'
import Contact from './components/Contact'
import Projects from './components/Projects'
import Experience from './components/Experience'
import CodeBackdrop from './components/CodeBackdrop'
import ReturnVisitorPopup from './components/ReturnVisitorPopup'
import Privacy from './components/Privacy'

import { About, Skills } from './components/Sections'
import { profile } from './data'
import { useI18n } from './i18n'

const SECTIONS = [
  'home',
  'about',
  'skills',
  'projects',
  'experience',
  'contact',
]

const BASE_PATH = import.meta.env.BASE_URL

function getSectionPath(id) {
  const base = BASE_PATH.endsWith('/')
    ? BASE_PATH
    : `${BASE_PATH}/`

  return `${base}${id}`
}

function getSectionFromPath(pathname) {
  const base = BASE_PATH.endsWith('/')
    ? BASE_PATH
    : `${BASE_PATH}/`

  let path = pathname

  if (path.startsWith(base)) {
    path = path.slice(base.length)
  } else {
    path = path.replace(/^\/+/, '')
  }

  const section = path.split('/')[0]

  return SECTIONS.includes(section) ? section : 'home'
}

export default function App() {
  const { t } = useI18n()

  const { scrollYProgress } = useScroll()

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
  })

  const [top, setTop] = useState(false)
  const [privacyOpen, setPrivacyOpen] = useState(false)

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    let lenis = null
    let animationFrame = null

    const scrollToSection = (id, smooth = true) => {
      const section = document.getElementById(id)

      if (!section) return

      if (lenis) {
        lenis.scrollTo(section, {
          offset: 0,
          immediate: !smooth,
        })
      } else {
        section.scrollIntoView({
          behavior: smooth && !reducedMotion ? 'smooth' : 'auto',
          block: 'start',
        })
      }
    }

    const navigateToSection = (id) => {
      if (!SECTIONS.includes(id)) return

      history.pushState({}, '', getSectionPath(id))
      scrollToSection(id)
    }

    const handleNavigationEvent = (event) => {
      const id = event.detail?.id

      if (SECTIONS.includes(id)) {
        navigateToSection(id)
      }
    }

    // The CV request modal uses this event to open the existing Privacy modal.
    // No URL change or page reload is needed.
    const handleOpenPrivacy = () => {
      setPrivacyOpen(true)
    }

    const handlePopState = () => {
      const id = getSectionFromPath(window.location.pathname)
      scrollToSection(id, false)
    }

    // Convert internal links into clean URLs without reloading.
    const handleInternalLinks = (event) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return
      }

      const link = event.target.closest?.('a')

      if (
        !link ||
        link.target === '_blank' ||
        link.hasAttribute('download')
      ) {
        return
      }

      let url

      try {
        url = new URL(link.href, window.location.href)
      } catch {
        return
      }

      if (url.origin !== window.location.origin) return

      let sectionId = ''

      if (url.hash) {
        sectionId = decodeURIComponent(url.hash.slice(1))
      } else {
        sectionId = getSectionFromPath(url.pathname)
      }

      if (!SECTIONS.includes(sectionId)) return

      event.preventDefault()
      navigateToSection(sectionId)
    }

    // Start Lenis only when reduced motion is not requested.
    if (!reducedMotion) {
      lenis = new Lenis({
        lerp: 0.1,
        anchors: true,
      })

      const raf = (time) => {
        lenis.raf(time)
        animationFrame = requestAnimationFrame(raf)
      }

      animationFrame = requestAnimationFrame(raf)
    }

    const handleScroll = () => {
      setTop(window.scrollY > 700)
    }

    window.addEventListener(
      'portfolio:navigate',
      handleNavigationEvent
    )
    window.addEventListener(
      'portfolio:open-privacy',
      handleOpenPrivacy
    )
    window.addEventListener('popstate', handlePopState)
    window.addEventListener('scroll', handleScroll, {
      passive: true,
    })
    document.addEventListener('click', handleInternalLinks)

    // Open the section corresponding to the current URL.
    const initialSection = getSectionFromPath(
      window.location.pathname
    )

    const expectedPath = getSectionPath(initialSection)

    if (window.location.pathname !== expectedPath) {
      history.replaceState({}, '', expectedPath)
    }

    handleScroll()

    const initialFrame = requestAnimationFrame(() => {
      scrollToSection(initialSection, false)
    })

    return () => {
      cancelAnimationFrame(initialFrame)

      if (animationFrame !== null) {
        cancelAnimationFrame(animationFrame)
      }

      lenis?.destroy()

      window.removeEventListener(
        'portfolio:navigate',
        handleNavigationEvent
      )
      window.removeEventListener(
        'portfolio:open-privacy',
        handleOpenPrivacy
      )
      window.removeEventListener('popstate', handlePopState)
      window.removeEventListener('scroll', handleScroll)
      document.removeEventListener('click', handleInternalLinks)
    }
  }, [])

  useEffect(() => {
    const elements = document.querySelectorAll('.bento')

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
        rootMargin: '-38% 0px -38% 0px',
      }
    )

    elements.forEach((element) => observer.observe(element))

    return () => observer.disconnect()
  }, [])

  return (
    <>
      <CodeBackdrop />

      <motion.div
        className="progress"
        style={{ scaleX }}
        aria-hidden="true"
      />

      <Nav />

      <ReturnVisitorPopup />

      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Experience />
        <Contact />
      </main>

      <footer className="footer wrap">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>

        <p>{t('footer.thanks')}</p>

        <p className="footer-privacy">
          <button
            type="button"
            onClick={() => setPrivacyOpen(true)}
            aria-haspopup="dialog"
            aria-expanded={privacyOpen}
          >
            Privacy Policy
          </button>
        </p>

        <p className="foot-icons">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <i
              className="fa-brands fa-github"
              aria-hidden="true"
            />
          </a>

          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <i
              className="fa-brands fa-linkedin"
              aria-hidden="true"
            />
          </a>
        </p>
      </footer>

      <a
        href={getSectionPath('home')}
        className="to-top"
        data-show={top}
        aria-label={t('footer.top')}
        tabIndex={top ? 0 : -1}
      >
        <i
          className="fa-solid fa-arrow-up"
          aria-hidden="true"
        />
      </a>

      <Privacy
        isOpen={privacyOpen}
        onClose={() => setPrivacyOpen(false)}
      />
    </>
  )
}
