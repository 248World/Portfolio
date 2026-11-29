import Reveal from './Reveal'
import SectionHead from './SectionHead'
import { education, profile } from '../data'
import { stack, skillProjects, experience } from '../proof'
import { useI18n } from '../i18n'

const asList = (v) => (Array.isArray(v) ? v : [])

export function About() {
  const { t } = useI18n()
  const [pre, hi, post] = asList(t('about.statement', undefined, []))
  const areas = asList(t('about.focus', undefined, []))
  return (
    <section id="about" className="section wrap">
      <div className="about-wrap">
        <Reveal as="p" className="eyebrow">{t('about.eyebrow')}</Reveal>
        <Reveal as="h2" delay={0.05} className="about-head">{profile.name}, <span>{t('about.headRole')}</span></Reveal>
        <Reveal as="p" delay={0.1} className="about-statement">{pre} <em>{hi}</em>{post}</Reveal>
        <div className="about-copy">
          <Reveal delay={0.15}><p>{t('about.p1')}</p></Reveal>
          <Reveal delay={0.2}><p>{t('about.p2')}</p></Reveal>
          <Reveal delay={0.25}><p className="about-close">{t('about.close')}</p></Reveal>
        </div>
      </div>

      {/* focus areas as a continuously moving strip (the list is repeated so the loop has no gap) */}
      <Reveal delay={0.3} className="marquee">
        <div className="marquee-track">
          {[0, 1, 2, 3].map((c) => (
            <ul key={c} className="marquee-list" aria-hidden={c > 0 ? 'true' : undefined}>
              {areas.map((f) => <li key={f}>{f}</li>)}
            </ul>
          ))}
        </div>
      </Reveal>
    </section>
  )
}

export function Education() {
  const { t } = useI18n()
  const head = t('education.head', undefined, ['', ''])
  return (
    <section id="education" className="section wrap">
      <SectionHead eyebrow={t('nav.education')} title={head[0]} dim={head[1]} />
      <div className="bento-grid">
        {education.map((e) => (
          <Reveal key={e.title} className="bento s12">
            <h3>{t('education.degree', undefined, e.title)}</h3>
            <p className="muted">{e.place}<br />{t('education.detail', undefined, e.detail)}</p>
          </Reveal>
        ))}
        {experience.length > 0 && (
          <Reveal delay={0.1} className="bento s12">
            <h3 className="sub">{t('experience.title')}</h3>
            <ul className="timeline">
              {experience.map((x) => (
                <li key={x.role + x.company}>
                  <h3>{x.role}</h3>
                  <p className="muted">{x.company} · {x.period}</p>
                  {x.summary && <p>{x.summary}</p>}
                </li>
              ))}
            </ul>
          </Reveal>
        )}
      </div>
    </section>
  )
}

// Jump to a project in the Projects section (Projects listens for this event).
const showProject = (name) => window.dispatchEvent(new CustomEvent('show-project', { detail: name }))

function Badge({ it }) {
  const { t } = useI18n()
  const used = skillProjects[it.name] || []
  const style = { '--bc': it.bg, '--fc': it.fg || '#fff' }
  const cls = `tbadge${it.learning ? ' learning' : ''}`
  const body = (
    <>
      <i className={it.icon} aria-hidden="true" />
      <span>{it.name}</span>
      {used.length > 0 && <i className="fa-solid fa-arrow-up-right-from-square tb-go" aria-hidden="true" />}
    </>
  )
  return used.length > 0
    ? <a className={cls} style={style} href="#projects" onClick={() => showProject(used[0])} title={`${t('skills.usedIn')}: ${used.join(', ')}`}>{body}</a>
    : <span className={cls} style={style}>{body}</span>
}

export function Skills() {
  const { t } = useI18n()
  const head = t('skills.head', undefined, ['', ''])
  return (
    <section id="skills" className="section wrap">
      <SectionHead eyebrow={t('nav.skills')} title={head[0]} dim={head[1]} />
      <Reveal as="p" className="stack-lead">{t('skills.lead')}</Reveal>
      {stack.map((g, gi) => (
        <Reveal key={g.id} delay={gi * 0.08} className="sgroup">
          <h3>{t(`skills.groups.${g.id}`)}</h3>
          <ul className="srow">
            {g.items.map((it, i) => <li key={it.name} style={{ '--i': i }}><Badge it={it} /></li>)}
          </ul>
        </Reveal>
      ))}
    </section>
  )
}