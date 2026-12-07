
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useI18n } from '../i18n'
import './CVRequestModal.css'

// In local development, Vite proxies /api to the Vercel dev server.
// For a deployed frontend, set VITE_CV_API_BASE_URL to the backend URL.
const API_BASE_URL = (import.meta.env.VITE_CV_API_BASE_URL || '').replace(/\/$/, '')

const COPY = {
  en: {
    title: 'Request my CV',
    intro: 'Please share a few details about your interest in my professional profile.',
    name: 'Full name',
    email: 'Professional email',
    company: 'Company or organisation',
    reason: 'Purpose of your request',
    choose: 'Select a reason',
    reasons: [
      ['internship', 'Internship opportunity'],
      ['recruitment', 'Recruitment process'],
      ['networking', 'Networking or referral'],
      ['other', 'Other'],
    ],
    consent: 'I have read and agree to the Privacy Policy. I understand that my details will be used to process this CV request.',
    privacy: 'Privacy Policy',
    submit: 'Continue',
    submitting: 'Sending request...',
    close: 'Close form',

    verifyTitle: 'Check your email',
    verifyIntro: 'I have sent a 6-digit verification code to the email address you provided. Enter it below to continue.',
    code: 'Verification code',
    verify: 'Verify email',
    verifying: 'Verifying...',

    downloadTitle: 'My CV is ready',
    accessUnavailableTitle: 'Your CV request is no longer available',
    downloadMessage: 'Thank you for your interest in my profile. Your email has been verified. You can now download my CV securely.',
    downloadedMessage: 'Your download has started. You can use the button again if you need another copy.',
    download: 'Download my CV',
    downloading: 'Preparing your download...',
    newRequest: 'Start a new request',

    accessUnavailable: 'Your download access is no longer available. It may have expired or reached the three-download limit. Please submit a new CV request if you need another copy.',

    requestError: 'I could not submit your request. Please check your connection and try again.',
    verifyError: 'That code could not be verified. Please check it and try again.',
    downloadError: 'I could not prepare the download. Please try again if your access token is still valid.',
    requiredCode: 'Please enter the 6-digit code.',
  },

  fr: {
    title: 'Demander mon CV',
    intro: 'Merci de partager quelques informations sur votre intérêt pour mon profil professionnel.',
    name: 'Nom complet',
    email: 'Adresse e-mail professionnelle',
    company: 'Entreprise ou organisation',
    reason: 'Motif de votre demande',
    choose: 'Sélectionnez un motif',
    reasons: [
      ['internship', 'Offre de stage'],
      ['recruitment', 'Processus de recrutement'],
      ['networking', 'Mise en réseau ou recommandation'],
      ['other', 'Autre'],
    ],
    consent: "J'ai lu et j'accepte la Politique de confidentialité. Je comprends que mes informations seront utilisées pour traiter cette demande de CV.",
    privacy: 'Politique de confidentialité',
    submit: 'Continuer',
    submitting: 'Envoi de la demande...',
    close: 'Fermer le formulaire',

    verifyTitle: 'Vérifiez votre e-mail',
    verifyIntro: "Je vous ai envoyé un code de vérification à 6 chiffres à l'adresse indiquée. Saisissez-le ci-dessous pour continuer.",
    code: 'Code de vérification',
    verify: "Vérifier l'adresse e-mail",
    verifying: 'Vérification...',

    downloadTitle: 'Mon CV est prêt',
    accessUnavailableTitle: 'Votre demande de CV n’est plus disponible',
    downloadMessage: 'Merci pour votre intérêt pour mon profil. Votre adresse e-mail a été vérifiée. Vous pouvez maintenant télécharger mon CV en toute sécurité.',
    downloadedMessage: 'Le téléchargement a commencé. Vous pouvez réutiliser le bouton si vous avez besoin d’une autre copie.',
    download: 'Télécharger mon CV',
    downloading: 'Préparation du téléchargement...',
    newRequest: 'Faire une nouvelle demande',

    accessUnavailable: 'Votre accès au téléchargement n’est plus disponible. Il a peut-être expiré ou atteint la limite de trois téléchargements. Veuillez soumettre une nouvelle demande de CV si vous avez besoin d’une autre copie.',

    requestError: "Votre demande n'a pas pu être envoyée. Vérifiez votre connexion et réessayez.",
    verifyError: 'Ce code n’a pas pu être vérifié. Vérifiez-le et réessayez.',
    downloadError: 'Le téléchargement n’a pas pu être préparé. Réessayez si votre jeton d’accès est toujours valide.',
    requiredCode: 'Veuillez saisir le code à 6 chiffres.',
  },
}

async function readJsonResponse(response) {
  try {
    return await response.json()
  } catch {
    return null
  }
}

export default function CVRequestModal({ onClose }) {
  const { lang } = useI18n()
  const copy = COPY[lang] || COPY.en

  const firstInput = useRef(null)
  const codeInput = useRef(null)
  const onCloseRef = useRef(onClose)
  const loadingRef = useRef(false)

  const [stage, setStage] = useState('request')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [requestId, setRequestId] = useState('')
  const [verificationCode, setVerificationCode] = useState('')
  const [downloadToken, setDownloadToken] = useState('')
  const [downloaded, setDownloaded] = useState(false)
  const [downloadAccessUnavailable, setDownloadAccessUnavailable] = useState(false)

  onCloseRef.current = onClose
  loadingRef.current = loading

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    if (stage === 'verify') {
      codeInput.current?.focus()
    } else if (stage === 'request') {
      firstInput.current?.focus()
    }

    const handleKeyDown = (event) => {
      // If the Privacy modal is open above this modal, let it handle Escape first.
      if (document.querySelector('.privacy-overlay')) return

      if (event.key === 'Escape' && !loadingRef.current) {
        onCloseRef.current?.()
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [stage])

  async function handleRequest(event) {
    event.preventDefault()
    setError('')

    const form = event.currentTarget
    if (!form.reportValidity()) return

    const formData = new FormData(form)

    const payload = {
      fullName: String(formData.get('fullName') || '').trim(),
      email: String(formData.get('email') || '').trim(),
      company: String(formData.get('company') || '').trim(),
      reason: String(formData.get('reason') || ''),
      consent: formData.get('privacyConsent') === 'Agreed',
      website: String(formData.get('website') || ''),
    }

    setLoading(true)

    try {
      const response = await fetch(`${API_BASE_URL}/api/cv/request`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      })

      const result = await readJsonResponse(response)

      if (!response.ok || result?.status !== 'success' || !result?.requestId) {
        throw new Error(result?.message || 'Request failed')
      }

      setRequestId(result.requestId)
      setStage('verify')
    } catch {
      setError(copy.requestError)
    } finally {
      setLoading(false)
    }
  }

  async function handleVerify(event) {
    event.preventDefault()
    setError('')

    if (!/^\d{6}$/.test(verificationCode)) {
      setError(copy.requiredCode)
      return
    }

    setLoading(true)

    try {
      const response = await fetch(`${API_BASE_URL}/api/cv/verify`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          requestId,
          code: verificationCode,
        }),
      })

      const result = await readJsonResponse(response)

      if (!response.ok || result?.status !== 'success' || !result?.downloadToken) {
        throw new Error(result?.message || 'Verification failed')
      }

      // Keep the short-lived token in component memory only.
      setDownloadToken(result.downloadToken)
      setVerificationCode('')
      setStage('download')
    } catch {
      setError(copy.verifyError)
    } finally {
      setLoading(false)
    }
  }

  function handleStartNewRequest() {
    setError('')
    setRequestId('')
    setVerificationCode('')
    setDownloadToken('')
    setDownloaded(false)
    setDownloadAccessUnavailable(false)
    setStage('request')
  }

  async function handleDownload() {
    if (!requestId || !downloadToken || loading || downloadAccessUnavailable) return

    setError('')
    setLoading(true)

    try {
      const response = await fetch(`${API_BASE_URL}/api/cv/download`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/pdf, application/json',
        },
        body: JSON.stringify({
          requestId,
          downloadToken,
        }),
      })

      if (!response.ok) {
        const result = await readJsonResponse(response)

        if (response.status === 403) {
          // Authorization may be expired, invalid, or exhausted.
          setDownloadAccessUnavailable(true)
          setDownloadToken('')
          setError(copy.accessUnavailable)
          return
        }

        throw new Error(result?.message || 'Download failed')
      }

      const pdfBlob = await response.blob()

      if (!pdfBlob.size || (pdfBlob.type && !pdfBlob.type.includes('pdf'))) {
        throw new Error('Invalid PDF response')
      }

      const objectUrl = URL.createObjectURL(pdfBlob)
      const link = document.createElement('a')

      link.href = objectUrl
      link.download = 'Varney-D-Fahnbulleh-CV.pdf'

      document.body.appendChild(link)
      link.click()
      link.remove()

      window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000)

      setDownloaded(true)
    } catch {
      setError(copy.downloadError)
    } finally {
      setLoading(false)
    }
  }

  return createPortal(
    <div
      className="cv-modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !loading) {
          onClose()
        }
      }}
    >
      <section
        className="cv-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cv-modal-title"
      >
        <button
          type="button"
          className="cv-modal-close"
          onClick={onClose}
          disabled={loading}
          aria-label={copy.close}
        >
          <i className="fa-solid fa-xmark" aria-hidden="true" />
        </button>

        <p className="cv-modal-kicker">VARNEY D. FAHNBULLEH</p>

        {stage === 'request' && (
          <>
            <h2 id="cv-modal-title">{copy.title}</h2>
            <p className="cv-modal-intro">{copy.intro}</p>

            <form className="cv-request-form" onSubmit={handleRequest}>
              <label>
                <span>{copy.name} *</span>
                <input
                  ref={firstInput}
                  type="text"
                  name="fullName"
                  autoComplete="name"
                  maxLength="120"
                  required
                  placeholder={lang === 'fr' ? 'Votre nom complet' : 'Your full name'}
                />
              </label>

              <label>
                <span>{copy.email} *</span>
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  maxLength="160"
                  required
                  placeholder="name@company.com"
                />
              </label>

              <label>
                <span>{copy.company} *</span>
                <input
                  type="text"
                  name="company"
                  autoComplete="organization"
                  maxLength="160"
                  required
                  placeholder={lang === 'fr' ? 'Nom de votre organisation' : 'Your organisation'}
                />
              </label>

              <label>
                <span>{copy.reason} *</span>
                <select name="reason" defaultValue="" required>
                  <option value="" disabled>{copy.choose}</option>
                  {copy.reasons.map(([value, label]) => (
                    <option key={value} value={value}>{label}</option>
                  ))}
                </select>
              </label>

              <label className="cv-consent">
                <input
                  type="checkbox"
                  name="privacyConsent"
                  value="Agreed"
                  required
                />
                <span>
                  {copy.consent}{' '}
                  <button
                    type="button"
                    className="cv-privacy-link"
                    onClick={() => {
                      window.dispatchEvent(new Event('portfolio:open-privacy'))
                    }}
                  >
                    {copy.privacy}
                  </button>.
                </span>
              </label>

              <div className="cv-honeypot" aria-hidden="true">
                <label>
                  Leave this field empty
                  <input
                    type="text"
                    name="website"
                    tabIndex="-1"
                    autoComplete="off"
                  />
                </label>
              </div>

              {error && (
                <p className="cv-form-error" role="alert">{error}</p>
              )}

              <button className="cv-submit" type="submit" disabled={loading}>
                {loading ? copy.submitting : copy.submit}
                {!loading && (
                  <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                )}
              </button>
            </form>
          </>
        )}

        {stage === 'verify' && (
          <>
            <h2 id="cv-modal-title">{copy.verifyTitle}</h2>
            <p className="cv-modal-intro">{copy.verifyIntro}</p>

            <form className="cv-request-form" onSubmit={handleVerify}>
              <label>
                <span>{copy.code} *</span>
                <input
                  ref={codeInput}
                  type="text"
                  name="verificationCode"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  pattern="[0-9]{6}"
                  minLength="6"
                  maxLength="6"
                  required
                  value={verificationCode}
                  onChange={(event) => {
                    setVerificationCode(
                      event.target.value.replace(/\D/g, '').slice(0, 6)
                    )
                  }}
                  placeholder="000000"
                  aria-label={copy.code}
                />
              </label>

              {error && (
                <p className="cv-form-error" role="alert">{error}</p>
              )}

              <button className="cv-submit" type="submit" disabled={loading}>
                {loading ? copy.verifying : copy.verify}
                {!loading && (
                  <i className="fa-solid fa-shield-halved" aria-hidden="true" />
                )}
              </button>
            </form>
          </>
        )}

        {stage === 'download' && (
          <div className="cv-success" role="status">
            <span className="cv-success-icon">
              <i className="fa-solid fa-check" aria-hidden="true" />
            </span>

            <h2 id="cv-modal-title">
              {downloadAccessUnavailable
                ? copy.accessUnavailableTitle
                : copy.downloadTitle}
            </h2>

            <p>
              {downloadAccessUnavailable
                ? copy.accessUnavailable
                : downloaded
                  ? copy.downloadedMessage
                  : copy.downloadMessage}
            </p>

            {error && !downloadAccessUnavailable && (
              <p className="cv-form-error" role="alert">{error}</p>
            )}

            <button
              className="cv-submit"
              type="button"
              onClick={
                downloadAccessUnavailable
                  ? handleStartNewRequest
                  : handleDownload
              }
              disabled={loading}
            >
              {loading
                ? copy.downloading
                : downloadAccessUnavailable
                  ? copy.newRequest
                  : copy.download}

              {!loading && (
                <i
                  className={`fa-solid ${
                    downloadAccessUnavailable
                      ? 'fa-arrow-right'
                      : 'fa-download'
                  }`}
                  aria-hidden="true"
                />
              )}
            </button>
          </div>
        )}
      </section>
    </div>,
    document.body
  )
}
