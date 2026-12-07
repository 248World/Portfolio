
import { useCallback, useEffect, useState } from 'react'
import { useI18n } from '../i18n'
import './ReturnVisitorPopup.css'

// Browser storage keys used by the visitor counter.
const VISIT_KEY = '248world_visit_count'
const SESSION_KEY = '248world_counted_this_session'
const DISMISSED_KEY = '248world_popup_dismissed'

// Format visit numbers correctly in English and French.
function formatVisitNumber(count, language) {
  if (language === 'fr') {
    return count === 1 ? '1re' : `${count}e`
  }

  const lastTwoDigits = count % 100

  if (lastTwoDigits >= 11 && lastTwoDigits <= 13) {
    return `${count}th`
  }

  switch (count % 10) {
    case 1:
      return `${count}st`
    case 2:
      return `${count}nd`
    case 3:
      return `${count}rd`
    default:
      return `${count}th`
  }
}

export default function ReturnVisitorPopup() {
  const { lang, t } = useI18n()

  const [visitCount, setVisitCount] = useState(0)
  const [isVisible, setIsVisible] = useState(false)

  // Count one visit per browser session.
  useEffect(() => {
    try {
      const alreadyCounted =
        sessionStorage.getItem(SESSION_KEY) === 'yes'

      const savedCount = Number(localStorage.getItem(VISIT_KEY))

      // Use zero if the stored count is invalid.
      const currentCount =
        Number.isSafeInteger(savedCount) && savedCount >= 0
          ? savedCount
          : 0

      let updatedCount = currentCount

      if (!alreadyCounted) {
        updatedCount = currentCount + 1

        localStorage.setItem(VISIT_KEY, String(updatedCount))
        sessionStorage.setItem(SESSION_KEY, 'yes')
      }

      setVisitCount(updatedCount)

      // Only show the popup to returning visitors.
      const alreadyDismissed =
        sessionStorage.getItem(DISMISSED_KEY) === 'yes'

      if (updatedCount > 1 && !alreadyDismissed) {
        setIsVisible(true)
      }
    } catch {
      // Do not interrupt visitors if browser storage is unavailable.
      setIsVisible(false)
    }
  }, [])

  // Close the popup and remember the dismissal for this session.
  const closePopup = useCallback(() => {
    try {
      sessionStorage.setItem(DISMISSED_KEY, 'yes')
    } catch {
      // The popup must still close if storage is unavailable.
    }

    setIsVisible(false)
  }, [])

  // Allow visitors to close the popup with the Escape key.
  useEffect(() => {
    if (!isVisible) return

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        closePopup()
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isVisible, closePopup])

  if (!isVisible) return null

  const visitLabel = formatVisitNumber(visitCount, lang)

  return (
    <aside
      className="return-popup"
      role="dialog"
      aria-labelledby="return-popup-title"
      aria-describedby="return-popup-message"
      aria-modal="false"
    >
      <button
        className="return-popup-close"
        type="button"
        onClick={closePopup}
        aria-label={t('returnVisit.close')}
      >
        <span aria-hidden="true">&times;</span>
      </button>

      <div className="return-popup-icon" aria-hidden="true">
        <i className="fa-regular fa-handshake" />
      </div>

      <h2 id="return-popup-title">
        {t('returnVisit.title')}
      </h2>

      <p
        id="return-popup-message"
        className="return-popup-message"
      >
        {t('returnVisit.message', { visit: visitLabel })}
      </p>

      <a
        className="return-popup-cta"
        href="#contact"
        onClick={closePopup}
      >
        {t('returnVisit.cta')}
        <i className="fa-solid fa-arrow-right" aria-hidden="true" />
      </a>

      <button
        className="return-popup-dismiss"
        type="button"
        onClick={closePopup}
      >
        {t('returnVisit.dismiss')}
      </button>
    </aside>
  )
}
