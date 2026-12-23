import { useEffect, useState } from 'react'
import { useI18n } from '../i18n'
import { useTheme } from '../theme'

const SECTIONS = [
  'home',
  'about',
  'skills',
  'projects',
  'experience',
  'contact',
]

const BASE_PATH = import.meta.env.BASE_URL

function sectionPath(id) {
  const base = BASE_PATH.endsWith('/') ? BASE_PATH : `${BASE_PATH}/`
  return `${base}${id}`
}

export default function Nav() {
  const { t, lang, setLang, langs } = useI18n()
  const { theme, toggle } = useTheme()

  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const observers = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id)
          }
        })
      },
      {
        rootMargin: '-45% 0px -50% 0px',
      }
    )

    SECTIONS.forEach((id) => {
      const section = document.getElementById(id)

      if (section) {
        observers.observe(section)
      }
    })

    return () => observers.disconnect()
  }, [])

  const toLight = theme === 'dark'
  const themeLabel = toLight ? t('nav.toLight') : t('nav.toDark')

  return (
    <header className="nav" data-open={open}>
      <a
        href={sectionPath('home')}
        className="nav-logo"
        aria-label={t('nav.logo')}
        onClick={() => setOpen(false)}
      >
        <i className="fa-solid fa-code" aria-hidden="true" />
      </a>

      <nav id="nav-links" aria-label={t('nav.main')}>
        {SECTIONS.map((id) => (
          <a
            key={id}
            href={sectionPath(id)}
            className={active === id ? 'on' : ''}
            aria-current={active === id ? 'page' : undefined}
            onClick={() => setOpen(false)}
          >
            {t(`nav.${id}`)}
          </a>
        ))}
      </nav>

      <div className="nav-tools">
        <div
          className="lang"
          role="group"
          aria-label={t('nav.language')}
        >
          {langs.map((language) => (
            <button
              key={language.code}
              lang={language.code}
              aria-pressed={lang === language.code}
              aria-label={`${language.label}, ${language.name}`}
              title={language.name}
              onClick={() => setLang(language.code)}
            >
              {language.label}
            </button>
          ))}
        </div>

        <button
          className="theme-btn"
          onClick={toggle}
          aria-label={themeLabel}
          title={themeLabel}
        >
          <i
            key={theme}
            className={`fa-solid ${toLight ? 'fa-sun' : 'fa-moon'}`}
            aria-hidden="true"
          />
        </button>

        <button
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="nav-links"
          onClick={() => setOpen((previous) => !previous)}
        >
          <span className="sr-only">{t('nav.menu')}</span>

          <i
            className={`fa-solid ${open ? 'fa-xmark' : 'fa-bars'}`}
            aria-hidden="true"
          />
        </button>
      </div>
    </header>
  )
}
