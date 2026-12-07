
import { useEffect } from 'react'
import { useI18n } from '../i18n'
import './Privacy.css'

const POLICY = {
  en: {
    title: 'Privacy & Data Protection',
    intro:
      'Your privacy matters. This policy explains what information may be collected when you visit this website, how it is used, and what rights you have.',
    updated: 'Last updated: 2 December 2026',
    close: 'Close privacy policy',
    sections: [
      {
        title: '1. Forms and personal information',
        text: 'The contact and CV request forms may collect your name, email address, company or organisation, reason for contacting me, and message. This information is used only to respond to your enquiry, communicate with you, or process your CV request. Your personal information is never sold or shared with unrelated third parties for their own marketing purposes. Web3Forms may process form submissions to deliver them to my email address.',
      },
      {
        title: '2. Email verification and communication',
        text: 'To help prevent fake or invalid email addresses, the domain of an email address may be checked through a public DNS service, such as Google or Cloudflare. A verification code or a confirmation and thank-you email may also be sent through EmailJS.',
      },
      {
        title: '3. Data storage and retention',
        text: 'Form information is used only for the purposes described in this policy. I aim to delete personal information no later than 12 months after the last exchange. Some information may remain temporarily in the systems of the services used to process forms and emails, according to their own retention policies.',
      },
      {
        title: '4. Website analytics and visit notifications',
        text: 'This website uses GoatCounter for anonymous audience measurement. No advertising cookies or behavioural advertising profiles are used. I may receive email alerts about new and returning visits. These alerts may include the visit date, traffic source, and device type. Your identity is included only when you have voluntarily provided identifying information, for example through the CV request form.',
      },
      {
        title: '5. Information stored on your device',
        text: 'This website may store your selected theme (light or dark), preferred language, the number of visits recorded within the last 30 days, and CV request form information, if you have submitted it, to avoid asking you for the same information repeatedly.',
      },
      {
        title: '6. Sharing and third-party services',
        text: 'Your personal information is not sold. It is not shared with unrelated organisations for their own marketing purposes. Services such as Web3Forms, EmailJS, GoatCounter, and public DNS providers may process technical or submitted information when necessary to provide their respective features.',
      },
      {
        title: '7. Your privacy rights',
        text: 'You may request access to your personal information, ask for inaccurate information to be corrected, or request deletion of your information. Contact me at varfahnbulleh@gmail.com.',
      },
      {
        title: '8. Website content and intellectual property',
        text: 'The texts, photographs, documents, graphics, design elements, and other original content published on this website belong to Varney D. Fahnbulleh unless otherwise stated. Reproduction, redistribution, modification, or use without prior permission is prohibited.',
      },
      {
        title: '9. Contact',
        text: 'For questions about this Privacy Policy or how your information is handled, contact varfahnbulleh@gmail.com.',
      },
    ],
  },

  fr: {
    title: 'Confidentialité et protection des données',
    intro:
      'Le respect de votre vie privée est important. Cette politique explique quelles informations peuvent être collectées lors de votre visite, comment elles sont utilisées et quels sont vos droits.',
    updated: 'Dernière mise à jour : 2 décembre 2026',
    close: 'Fermer la politique de confidentialité',
    sections: [
      {
        title: '1. Formulaires et informations personnelles',
        text: 'Les formulaires de contact et de demande de CV peuvent recueillir votre nom, votre adresse e-mail, votre entreprise ou organisation, le motif de votre demande et votre message. Ces informations sont utilisées uniquement pour répondre à votre demande ou traiter votre demande de CV. Vos données personnelles ne sont jamais vendues ni communiquées à des tiers sans rapport avec ces finalités à des fins de marketing. Web3Forms peut traiter les soumissions afin de les transmettre à mon adresse e-mail.',
      },
      {
        title: '2. Vérification des e-mails et communication',
        text: 'Afin de limiter les adresses e-mail fausses ou invalides, le domaine d’une adresse e-mail peut être vérifié à l’aide d’un service DNS public, tel que Google ou Cloudflare. Un code de vérification ou un e-mail de confirmation et de remerciement peut également être envoyé via EmailJS.',
      },
      {
        title: '3. Stockage et durée de conservation',
        text: 'Les informations transmises via les formulaires sont utilisées uniquement aux fins décrites dans cette politique. Je m’engage à supprimer les données personnelles au plus tard 12 mois après le dernier échange. Certains prestataires peuvent conserver temporairement des informations selon leurs propres règles.',
      },
      {
        title: '4. Statistiques et notifications de visite',
        text: 'Ce site utilise GoatCounter pour mesurer anonymement son audience. Aucun cookie publicitaire ni profilage à des fins publicitaires n’est utilisé. Je peux recevoir des alertes par e-mail concernant les nouvelles visites et les visites répétées, avec la date, la source du trafic et le type d’appareil. Votre identité n’est incluse que lorsque vous avez volontairement fourni des informations permettant de vous identifier, par exemple via le formulaire de demande de CV.',
      },
      {
        title: '5. Informations stockées sur votre appareil',
        text: 'Ce site peut enregistrer votre thème préféré (clair ou sombre), votre langue préférée, le nombre de visites enregistrées au cours des 30 derniers jours et, si vous avez rempli le formulaire de demande de CV, certaines informations permettant d’éviter de vous demander plusieurs fois les mêmes renseignements.',
      },
      {
        title: '6. Partage et services tiers',
        text: 'Vos données personnelles ne sont pas vendues ni communiquées à des organisations sans rapport avec votre demande à des fins de marketing. Web3Forms, EmailJS, GoatCounter et les fournisseurs DNS publics peuvent traiter des informations techniques ou les données transmises lorsque cela est nécessaire à leurs fonctionnalités.',
      },
      {
        title: '7. Vos droits',
        text: 'Vous pouvez demander l’accès à vos informations personnelles, la rectification des informations inexactes ou la suppression de vos données. Pour exercer ces droits, contactez-moi à varfahnbulleh@gmail.com.',
      },
      {
        title: '8. Contenu du site et propriété intellectuelle',
        text: 'Les textes, photographies, documents, éléments graphiques et autres contenus originaux publiés sur ce site appartiennent à Varney D. Fahnbulleh, sauf indication contraire. Toute reproduction, redistribution, modification ou utilisation sans autorisation préalable est interdite.',
      },
      {
        title: '9. Contact',
        text: 'Pour toute question concernant cette politique de confidentialité ou le traitement de vos informations, contactez-moi à varfahnbulleh@gmail.com.',
      },
    ],
  },
}

export default function Privacy({ isOpen, onClose }) {
  const { lang } = useI18n()
  const policy = POLICY[lang] || POLICY.en

  useEffect(() => {
    if (!isOpen) return

    const previousOverflow = document.body.style.overflow

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div
      className="privacy-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <section
        className="privacy-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="privacy-title"
      >
        <button
          type="button"
          className="privacy-close"
          onClick={onClose}
          aria-label={policy.close}
          title={policy.close}
        >
          <i className="fa-solid fa-xmark" aria-hidden="true" />
        </button>

        <div className="privacy-heading">
          <p className="privacy-kicker">VARNEY D. FAHNBULLEH</p>
          <h1 id="privacy-title">{policy.title}</h1>
          <p className="privacy-intro">{policy.intro}</p>
          <p className="privacy-updated">{policy.updated}</p>
        </div>

        <div className="privacy-content">
          {policy.sections.map((item) => (
            <article className="privacy-item" key={item.title}>
              <h2>{item.title}</h2>
              <p>{item.text}</p>
            </article>
          ))}
        </div>

        <div className="privacy-modal-footer">
          <a href="mailto:varfahnbulleh@gmail.com">
            varfahnbulleh@gmail.com
          </a>
        </div>
      </section>
    </div>
  )
}
