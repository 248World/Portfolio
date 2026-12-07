
import { useState } from 'react'
import Reveal from './Reveal'
import SectionHead from './SectionHead'
import { experience } from '../experience'
import { education } from '../education'
import { useI18n } from '../i18n'

export default function Experience() {
  const { t, lang } = useI18n()
  const [expanded, setExpanded] = useState({})

  // Supports plain strings and bilingual objects.
  const L = (v) =>
    v && typeof v === 'object' && !Array.isArray(v)
      ? (v[lang] ?? v.en)
      : v

  const head = t('experience.head', undefined, ['', ''])

  const labels = {
    more: lang === 'fr' ? 'Voir les détails' : 'View details',
    less: lang === 'fr' ? 'Masquer les détails' : 'Hide details',
    overview: lang === 'fr' ? 'À propos du stage' : 'Internship overview',
    project: lang === 'fr' ? 'Projet réalisé' : 'Project developed',
    skills: lang === 'fr' ? 'Technologies utilisées' : 'Technologies used',
  }

  const toggle = (id) => {
    setExpanded((previous) => ({
      ...previous,
      [id]: !previous[id],
    }))
  }

  return (
    <section id="experience" className="section wrap">
      <SectionHead
        eyebrow={t('nav.experience')}
        title={head[0]}
        dim={head[1]}
      />

      {experience.length === 0 ? (
        <Reveal className="xp-empty">
          {t('experience.soon')}
        </Reveal>
      ) : (
        <ol className="tl">
          {experience.map((x, i) => {
            const isOpen = !!expanded[x.id || x.company]
            const detailsId = `xp-details-${x.id || i}`

            return (
              <Reveal
                as="li"
                key={x.id || x.company}
                delay={i * 0.08}
                className={`tl-item xp-item ${isOpen ? 'is-open' : ''}`}
              >
                <span className="tl-dot" aria-hidden="true" />

                <div className="xp-content">
                  <p className="tl-meta">
                    {x.period && <span>{x.period}</span>}
                    {L(x.location) && <span>{L(x.location)}</span>}
                  </p>

                  <h3 className="xp-co">{L(x.company)}</h3>
                  <p className="xp-role">{L(x.role)}</p>

                  {L(x.summary) && (
                    <p className="xp-sum">{L(x.summary)}</p>
                  )}

                  <button
                    type="button"
                    className="xp-toggle"
                    onClick={() => toggle(x.id || x.company)}
                    aria-expanded={isOpen}
                    aria-controls={detailsId}
                  >
                    <span>{isOpen ? labels.less : labels.more}</span>
                    <i
                      className={`fa-solid ${isOpen ? 'fa-arrow-up' : 'fa-arrow-down'}`}
                      aria-hidden="true"
                    />
                  </button>

                  <div
                    id={detailsId}
                    className={`xp-details ${isOpen ? 'expanded' : ''}`}
                    aria-hidden={!isOpen}
                  >
                    <div className="xp-details-inner">
                      <div className="xp-details-content">

                        {L(x.details) && (
                          <div className="xp-detail-block">
                            <p className="xp-label">{labels.overview}</p>
                            <p className="xp-detail-text">
                              {L(x.details)}
                            </p>
                          </div>
                        )}

                        {x.projects?.length > 0 && (
                          <div className="xp-detail-block">
                            <p className="xp-label">
                              {labels.project}
                            </p>

                            <ul className="xp-list">
                              {x.projects.map((p) => (
                                <li key={p.name}>
                                  <div className="xp-project-info">
                                    <b>{L(p.name)}</b>

                                    {L(p.description) && (
                                      <p>{L(p.description)}</p>
                                    )}

                                    {p.tech?.length > 0 && (
                                      <div className="xp-tech">
                                        <span className="xp-tech-label">
                                          {labels.skills}
                                        </span>
                                        <ul className="chips small">
                                          {p.tech.map((k) => (
                                            <li key={k}>{k}</li>
                                          ))}
                                        </ul>
                                      </div>
                                    )}
                                  </div>

                                  {(p.link || p.repo) && (
                                    <div className="xp-links">
                                      {p.link && (
                                        <a
                                          href={p.link}
                                          target="_blank"
                                          rel="noreferrer"
                                        >
                                          <i
                                            className="fa-solid fa-arrow-up-right-from-square"
                                            aria-hidden="true"
                                          />
                                          {t('projects.live')}
                                        </a>
                                      )}

                                      {p.repo && (
                                        <a
                                          href={p.repo}
                                          target="_blank"
                                          rel="noreferrer"
                                        >
                                          <i
                                            className="fa-brands fa-github"
                                            aria-hidden="true"
                                          />
                                          {t('projects.github')}
                                        </a>
                                      )}
                                    </div>
                                  )}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </ol>
      )}

      {/* Education */}
      <Reveal as="h3" className="edu-sub">
        {t('experience.educationTitle')}
      </Reveal>

      <ol className="tl tl-edu">
        {education.map((e, i) => (
          <Reveal
            as="li"
            key={e.id}
            delay={i * 0.08}
            className="tl-item"
          >
            <span className="tl-dot" aria-hidden="true" />

            <div>
              {(L(e.level) || e.period) && (
                <p className="tl-meta">
                  {L(e.level) && <span>{L(e.level)}</span>}
                  {e.period && <span>{e.period}</span>}
                </p>
              )}

              <h3 className="edu-title">{L(e.title)}</h3>

              {L(e.school) && (
                <p className="edu-school">{L(e.school)}</p>
              )}

              <p className="edu-uni">
                {[L(e.university), L(e.place)]
                  .filter(Boolean)
                  .join(' · ')}
              </p>
            </div>
          </Reveal>
        ))}
      </ol>
    </section>
  )
}
