import { useEffect, useState } from 'react'
import { useI18n } from '../i18n'
import { useTheme } from '../theme'

const SECTIONS = ['home', 'about', 'skills', 'projects', 'education', 'contact']

export default function Nav() {
  const { t, lang, setLang, langs } = useI18n()
  const { theme, toggle } = useTheme()
  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    )
    SECTIONS.forEach((id) => { const el = document.getElementById(id); el && io.observe(el) })
    return () => io.disconnect()
  }, [])

  const toLight = theme === 'dark'
  const themeLabel = toLight ? t('nav.toLight') : t('nav.toDark')

  return (
    <header className="nav" data-open={open}>
      <a href="#home" className="nav-logo" aria-label={t('nav.logo')}><i className="fa-solid fa-code" aria-hidden="true" /></a>
      <nav id="nav-links" aria-label={t('nav.main')}>
        {SECTIONS.map((id) => (
          <a key={id} href={`#${id}`} className={active === id ? 'on' : ''}
             aria-current={active === id ? 'true' : undefined} onClick={() => setOpen(false)}>
            {t(`nav.${id}`)}
          </a>
        ))}
      </nav>
      <div className="nav-tools">
        <div className="lang" role="group" aria-label={t('nav.language')}>
          {langs.map((l) => (
            <button key={l.code} lang={l.code} aria-pressed={lang === l.code} aria-label={l.name} title={l.name} onClick={() => setLang(l.code)}>{l.label}</button>
          ))}
        </div>
        <button className="theme-btn" onClick={toggle} aria-label={themeLabel} title={themeLabel}>
          <i key={theme} className={`fa-solid ${toLight ? 'fa-sun' : 'fa-moon'}`} aria-hidden="true" />
        </button>
        <button className="nav-toggle" aria-expanded={open} aria-controls="nav-links" onClick={() => setOpen(!open)}>
          <span className="sr-only">{t('nav.menu')}</span>
          <i className={`fa-solid ${open ? 'fa-xmark' : 'fa-bars'}`} aria-hidden="true" />
        </button>
      </div>
    </header>
  )
}