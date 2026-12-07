
import { useState } from 'react'
import Reveal from './Reveal'
import SectionHead from './SectionHead'
import { profile } from '../data'
import { useI18n } from '../i18n'

const ENDPOINT = 'https://formspree.io/f/xljbywwe'
const WHATSAPP_URL = 'https://wa.me/212621096641'

const empty = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

export default function Contact() {
  const { t } = useI18n()
  const head = t('contact.head', undefined, ['', ''])

  const [v, setV] = useState(empty)
  const [err, setErr] = useState({})
  const [status, setStatus] = useState('idle')

  const set = (key) => (e) => {
    setV((current) => ({ ...current, [key]: e.target.value }))
    setErr((current) => ({ ...current, [key]: false }))
  }

  async function submit(e) {
    e.preventDefault()

    const errors = {}

    if (v.name.trim().length < 2) errors.name = true

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) {
      errors.email = true
    }

    if (v.subject.trim().length < 3) errors.subject = true
    if (v.message.trim().length < 10) errors.message = true

    setErr(errors)

    if (Object.keys(errors).length > 0) return

    setStatus('sending')

    try {
      const formData = new FormData()

      formData.append('name', v.name.trim())
      formData.append('email', v.email.trim())
      formData.append('subject', v.subject.trim())
      formData.append('message', v.message.trim())

      const response = await fetch(ENDPOINT, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
        },
        body: formData,
      })

      if (!response.ok) {
        throw new Error('Message submission failed')
      }

      setStatus('sent')
      setV(empty)
      setErr({})
    } catch (error) {
      console.error('Contact form error:', error)
      setStatus('failed')
    }
  }

  const field = (key, options = {}) => (
    <label className="contact-field">
      <span>{t(`contact.${key}`)}</span>

      {key === 'message' ? (
        <textarea
          name={key}
          rows="6"
          value={v[key]}
          onChange={set(key)}
          aria-invalid={!!err[key]}
          required
          {...options}
        />
      ) : (
        <input
          name={key}
          type={key === 'email' ? 'email' : 'text'}
          value={v[key]}
          onChange={set(key)}
          aria-invalid={!!err[key]}
          required
          {...options}
        />
      )}

      {err[key] && (
        <span className="contact-error" role="alert">
          {t(`contact.errors.${key}`)}
        </span>
      )}
    </label>
  )

  return (
    <>
      <section id="contact" className="section wrap">
        <SectionHead
          eyebrow={t('nav.contact')}
          title={head[0]}
          dim={head[1]}
        />

        <div className="contact-layout">

          {/* Contact information */}
          <Reveal className="contact-info">
            <p className="contact-intro">
              {t('contact.lead')}
            </p>

            <div className="contact-methods">
              <a
                href={`mailto:${profile.email}`}
                className="contact-method"
              >
                <i
                  className="fa-solid fa-envelope"
                  aria-hidden="true"
                />
                <span>
                  <small>Email</small>
                  <strong>{profile.email}</strong>
                </span>
              </a>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="contact-method"
              >
                <i
                  className="fa-brands fa-linkedin"
                  aria-hidden="true"
                />
                <span>
                  <small>LinkedIn</small>
                  <strong>Connect with me</strong>
                </span>
              </a>

              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="contact-method"
              >
                <i
                  className="fa-brands fa-github"
                  aria-hidden="true"
                />
                <span>
                  <small>GitHub</small>
                  <strong>Explore my projects</strong>
                </span>
              </a>
            </div>
          </Reveal>

          {/* Contact form */}
          <Reveal delay={0.12} className="contact-form-wrap">
            <form
              className="contact-form"
              onSubmit={submit}
              noValidate
            >
              <div className="contact-form-heading">
                <h3>Send me a message</h3>
                <p>
                  Fill in the details below and I'll get back to you.
                </p>
              </div>

              <div className="contact-fields">
                {field('name', { autoComplete: 'name' })}
                {field('email', { autoComplete: 'email' })}
                {field('subject')}
                {field('message')}
              </div>

              <button
                type="submit"
                className="contact-submit"
                disabled={status === 'sending'}
              >
                {status === 'sending'
                  ? 'Sending...'
                  : 'Send message'}
              </button>

              {status !== 'idle' && (
                <p
                  className={`contact-feedback ${status}`}
                  role="status"
                  aria-live="polite"
                >
                  {status === 'sent' &&
                    'Your message has been sent successfully. Thank you for reaching out!'}

                  {status === 'failed' &&
                    'Something went wrong. Please try again or contact me by email.'}
                </p>
              )}
            </form>
          </Reveal>

        </div>
      </section>

      {/* Floating WhatsApp button */}
      <a
        href={WHATSAPP_URL}
        className="whatsapp-float"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Varney on WhatsApp"
      >
        <i
          className="fa-brands fa-whatsapp"
          aria-hidden="true"
        />
        <span>Chat with Varney</span>
      </a>
    </>
  )
}
