import { useState } from 'react'
import Reveal from './Reveal'
import SectionHead from './SectionHead'
import { profile } from '../data'
import { useI18n } from '../i18n'

const ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT
const empty = { name: '', email: '', subject: '', message: '' }

export default function Contact() {
  const { t } = useI18n()
  const head = t('contact.head', undefined, ['', ''])
  const [v, setV] = useState(empty)
  const [err, setErr] = useState({})      // holds field names, translated at render so a language switch updates them
  const [status, setStatus] = useState('idle') // idle | sending | sent | failed | unconfigured

  const set = (k) => (e) => setV({ ...v, [k]: e.target.value })

  async function submit(e) {
    e.preventDefault()
    const n = {}
    if (v.name.trim().length < 2) n.name = true
    if (!/^\S+@\S+\.\S+$/.test(v.email)) n.email = true
    if (v.subject.trim().length < 3) n.subject = true
    if (v.message.trim().length < 10) n.message = true
    setErr(n)
    if (Object.keys(n).length) return
    if (!ENDPOINT) return setStatus('unconfigured')
    setStatus('sending')
    try {
      const r = await fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(v) })
      if (!r.ok) throw new Error()
      setStatus('sent'); setV(empty)
    } catch { setStatus('failed') }
  }

  const field = (k, extra = {}) => (
    <label>{t(`contact.${k}`)}
      {k === 'message' ? <textarea rows="5" value={v[k]} onChange={set(k)} aria-invalid={!!err[k]} {...extra} /> : <input value={v[k]} onChange={set(k)} aria-invalid={!!err[k]} {...extra} />}
      {err[k] && <span className="err" role="alert">{t(`contact.errors.${k}`)}</span>}
    </label>
  )

  return (
    <section id="contact" className="section wrap">
      <SectionHead eyebrow={t('nav.contact')} title={head[0]} dim={head[1]} />
      <div className="bento-grid">
        <Reveal className="bento s5">
          <p className="muted">{t('contact.lead')}</p>
          <ul className="contact-links">
            <li><a href={`mailto:${profile.email}`}><i className="fa-solid fa-envelope" aria-hidden="true" />{profile.email}</a></li>
            <li><a href={profile.linkedin} target="_blank" rel="noreferrer"><i className="fa-brands fa-linkedin" aria-hidden="true" />LinkedIn</a></li>
            <li><a href={profile.github} target="_blank" rel="noreferrer"><i className="fa-brands fa-github" aria-hidden="true" />GitHub</a></li>
          </ul>
        </Reveal>
        <Reveal delay={0.12} className="bento s7">
          <form onSubmit={submit} noValidate>
            {field('name', { autoComplete: 'name' })}
            {field('email', { type: 'email', autoComplete: 'email' })}
            {field('subject')}
            {field('message')}
            <button className="btn btn-white" disabled={status === 'sending'}>
              {status === 'sending' ? t('contact.sending') : <>{t('contact.send')} <i className="fa-solid fa-paper-plane" aria-hidden="true" /></>}
            </button>
            <p className="status" role="status" data-s={status}>
              {['sent', 'failed', 'unconfigured'].includes(status) && t(`contact.status.${status}`)}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  )
}