
import { useEffect, useRef, useState } from 'react'
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'framer-motion'

import { profile } from '../data'
import { useI18n } from '../i18n'
import CVRequestModal from './CVRequestModal'

const ROLE_MS = 5000

const asList = (value) => (
  Array.isArray(value) ? value : []
)

/* ---------- Name: cinematic letter reveal ---------- */
function Letters({ text, offset, tint }) {
  const n = text.length

  return [...text].map((character, index) =>
    character === ' ' ? (
      <span key={index} className="sp" />
    ) : (
      <span
        key={index}
        className="lt"
        style={{
          '--i': offset + index,
          color: tint
            ? `color-mix(in srgb, var(--accent) ${
                Math.round((index / (n - 1)) * 100)
              }%, var(--text-strong))`
            : undefined,
        }}
      >
        {character}
      </span>
    )
  )
}

/* ---------- Animated split name line ---------- */
function SplitLine({ text, offset, tint, progress, dist }) {
  const left = useTransform(
    progress,
    [0, 0.8],
    ['0vw', `${-dist}vw`]
  )

  const right = useTransform(
    progress,
    [0, 0.8],
    ['0vw', `${dist}vw`]
  )

  const seam = useTransform(
    progress,
    [0, 0.15],
    [0, 1]
  )

  return (
    <span className="line">
      <motion.span
        className="half hl"
        style={{ x: left }}
        aria-hidden="true"
      >
        <Letters text={text} offset={offset} tint={tint} />
      </motion.span>

      <motion.span
        className="half hr"
        style={{ x: right }}
        aria-hidden="true"
      >
        <Letters text={text} offset={offset} tint={tint} />
      </motion.span>

      <motion.i
        className="seam"
        style={{
          scaleY: seam,
          opacity: seam,
        }}
        aria-hidden="true"
      />
    </span>
  )
}

/* ---------- Rotating professional titles ---------- */
function Role() {
  const { t } = useI18n()

  const roles = asList(
    t('hero.roles', undefined, [])
  )

  const [state, setState] = useState({
    i: 0,
    prev: null,
  })

  useEffect(() => {
    if (roles.length < 2) return

    const timer = setInterval(() => {
      setState((current) => ({
        i: (current.i + 1) % roles.length,
        prev: current.i,
      }))
    }, ROLE_MS)

    return () => clearInterval(timer)
  }, [roles.length])

  return (
    <p className={`role${state.prev === null ? ' boot' : ''}`}>
      <span className="role-fixed">
        {t('hero.iAm')}
      </span>

      <span className="role-slot">
        {roles.map((role, index) => (
          <span
            key={index}
            className={`role-item${
              index === state.i
                ? ' on'
                : index === state.prev
                  ? ' off'
                  : ''
            }`}
            aria-hidden={index !== state.i}
          >
            {role.split(' ').map((word, wordIndex, words) => {
              const start = words
                .slice(0, wordIndex)
                .join(' ')
                .length + (wordIndex ? 1 : 0)

              return (
                <span key={wordIndex}>
                  <span className="rw">
                    {[...word].map((character, characterIndex) => (
                      <span
                        key={characterIndex}
                        className="rc"
                        style={{ '--j': start + characterIndex }}
                      >
                        {character}
                      </span>
                    ))}
                  </span>

                  {wordIndex < words.length - 1 ? ' ' : ''}
                </span>
              )
            })}
          </span>
        ))}
      </span>
    </p>
  )
}

/* ---------- Hero section ---------- */
export default function Hero() {
  const { t } = useI18n()

  const chips = asList(
    t('hero.chips', undefined, [])
  )

  const ref = useRef(null)

  const reduce = useReducedMotion()

  // Controls the CV request form.
  const [showCVModal, setShowCVModal] = useState(false)

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })

  const photoY = useTransform(
    scrollYProgress,
    [0, 1],
    [0, reduce ? 0 : 60]
  )

  const textY = useTransform(
    scrollYProgress,
    [0, 1],
    [0, reduce ? 0 : -40]
  )

  const fade = useTransform(
    scrollYProgress,
    [0.55, 0.95],
    [1, 0]
  )

  const dist = reduce ? 5 : 16

  const enter = (delay) => (
    reduce
      ? {}
      : {
          initial: {
            opacity: 0,
            y: 22,
          },
          animate: {
            opacity: 1,
            y: 0,
          },
          transition: {
            duration: 0.9,
            delay,
            ease: [0.16, 1, 0.3, 1],
          },
        }
  )

  return (
    <section id="home" ref={ref} className="hero">

      {/* Name */}
      <motion.div
        className="hero-name"
        style={{ y: textY }}
      >
        <motion.h1
          style={{ opacity: fade }}
          aria-label="Varney D. Fahnbulleh"
        >
          <SplitLine
            text="Varney D."
            offset={0}
            progress={scrollYProgress}
            dist={dist}
          />

          <SplitLine
            text="Fahnbulleh"
            offset={9}
            tint
            progress={scrollYProgress}
            dist={dist}
          />
        </motion.h1>
      </motion.div>

      {/* Portrait card */}
      <motion.div
        className="hero-photo"
        style={{ y: photoY }}
      >
        <motion.div
          className="portrait"
          {...(
            reduce
              ? {}
              : {
                  initial: {
                    opacity: 0,
                    y: 36,
                    scale: 0.98,
                  },
                  animate: {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                  },
                  transition: {
                    duration: 1.2,
                    delay: 0.9,
                    ease: [0.16, 1, 0.3, 1],
                  },
                }
          )}
        >
          <figure className="photo">
            {profile.portrait && (
              <img
                src={profile.portrait}
                alt={t('hero.photoAlt', {
                  name: profile.name,
                })}
                width="880"
                height="1100"
                fetchPriority="high"
              />
            )}
          </figure>

          <ul className="fchips">
            {chips.map((chip) => (
              <li key={chip} className="fchip">
                {chip}
              </li>
            ))}
          </ul>
        </motion.div>
      </motion.div>

      {/* Introduction and actions */}
      <motion.div
        className="hero-rest"
        style={{ y: textY }}
      >
        <motion.div {...enter(1.25)}>
          <Role />
        </motion.div>

        <motion.p
          {...enter(1.45)}
          className="hero-intro"
        >
          {t('hero.intro')}
        </motion.p>

        <motion.div
          {...enter(1.65)}
          className="hero-actions"
        >
          {/* Opens the CV request form */}
          <button
            type="button"
            className="cta cta-primary"
            onClick={() => setShowCVModal(true)}
          >
            <span>{t('hero.downloadCv')}</span>

            <i
              className="fa-solid fa-download"
              aria-hidden="true"
            />
          </button>

          <a
            className="cta cta-secondary"
            href="#contact"
          >
            {t('hero.contact')}
          </a>

          <span className="hero-social">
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
          </span>
        </motion.div>
      </motion.div>

      {/* CV request modal */}
      {showCVModal && (
        <CVRequestModal
          onClose={() => setShowCVModal(false)}
        />
      )}

    </section>
  )
}
