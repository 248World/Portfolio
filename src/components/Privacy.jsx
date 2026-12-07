import { useEffect } from 'react'
import { useI18n } from '../i18n'
import './Privacy.css'

const POLICY = {
  en: {
    title: 'Privacy & Data Protection',
    intro:
      'Your privacy matters. This policy explains what information may be collected when you use this website, how it is used, and what choices and rights you have.',
    updated: 'Last updated: 7 December 2026',
    close: 'Close privacy policy',
    sections: [
      {
        title: '1. Contact form and personal information',
        text: 'If you contact me through the website form, you may provide your name, email address, subject, and message. This information is used to read and respond to your enquiry and communicate with you. Please avoid including sensitive personal information in your message. The form is processed through Formspree, which may process submitted information to provide its form-handling service.',
      },
      {
        title: '2. Data storage and retention',
        text: 'I aim to retain personal information only for as long as it is needed to handle your enquiry and maintain the resulting communication. I aim to delete personal information under my control no later than 12 months after the last exchange, unless a longer period is required for a legitimate legal purpose. Formspree and other service providers may retain information in accordance with their own policies and retention practices.',
      },
      {
        title: '3. Information stored on your device',
        text: 'This website stores certain preferences in your browser, including your selected theme (light or dark) and preferred language. It also uses browser storage to maintain a local visit counter and to avoid counting multiple visits within the same browser session. The visit counter is stored on your device.',
      },
      {
        title: '4. Third-party services',
        text: 'The contact form uses Formspree to receive and deliver submissions. When you submit the form, the information you provide is handled by Formspree as part of that service. Its own privacy policy and retention practices also apply. This website does not currently integrate third-party audience analytics, email verification through public DNS services, or email notification services for visitor tracking.',
      },
      {
        title: '5. Sharing of personal information',
        text: 'I do not sell your personal information or share it with unrelated organisations for their own marketing purposes. Information may be processed by Formspree when necessary to operate the contact form. I do not use information submitted through the form for unrelated purposes.',
      },
      {
        title: '6. Your privacy rights',
        text: 'You may contact me to request access to personal information you have provided, ask for inaccurate information to be corrected, or request its deletion. These requests may be subject to applicable legal requirements and information retained by service providers under their own policies. Contact me at varfahnbulleh@gmail.com.',
      },
      {
        title: '7. Website content and intellectual property',
        text: 'The texts, photographs, documents, graphics, design elements, and other original content published on this website belong to Varney D. Fahnbulleh unless otherwise stated. Reproduction, redistribution, modification, or use without prior permission is prohibited, except where permitted by applicable law.',
      },
      {
        title: '8. Contact',
        text: 'For questions about this Privacy Policy or how your information is handled, contact me at varfahnbulleh@gmail.com.',
      },
    ],
  },

  fr: {
    title: 'Confidentialité et protection des données',
    intro:
      'Le respect de votre vie privée est important. Cette politique explique quelles informations peuvent être recueillies lorsque vous utilisez ce site, comment elles sont utilisées ainsi que vos choix et vos droits.',
    updated: 'Dernière mise à jour : 7 décembre 2026',
    close: 'Fermer la politique de confidentialité',
    sections: [
      {
        title: '1. Formulaire de contact et informations personnelles',
        text: 'Si vous me contactez au moyen du formulaire du site, vous pouvez fournir votre nom, votre adresse e-mail, l’objet de votre message et son contenu. Ces informations servent à prendre connaissance de votre demande, à y répondre et à communiquer avec vous. Évitez d’inclure des informations personnelles sensibles dans votre message. Le formulaire est traité par Formspree, qui peut traiter les informations transmises afin de fournir son service de gestion des formulaires.',
      },
      {
        title: '2. Stockage et durée de conservation',
        text: 'Je m’efforce de conserver les informations personnelles uniquement pendant la durée nécessaire au traitement de votre demande et aux échanges qui en découlent. Je vise à supprimer les informations personnelles sous mon contrôle au plus tard 12 mois après le dernier échange, sauf si une durée plus longue est nécessaire pour une obligation légale légitime. Formspree et les autres prestataires peuvent conserver certaines informations conformément à leurs propres politiques et pratiques de conservation.',
      },
      {
        title: '3. Informations stockées sur votre appareil',
        text: 'Ce site enregistre certaines préférences dans votre navigateur, notamment le thème choisi (clair ou sombre) et la langue préférée. Il utilise également le stockage du navigateur pour conserver un compteur local de visites et éviter de compter plusieurs visites au cours d’une même session. Le compteur de visites est stocké sur votre appareil.',
      },
      {
        title: '4. Services tiers',
        text: 'Le formulaire de contact utilise Formspree pour recevoir et transmettre les messages. Lorsque vous soumettez le formulaire, les informations fournies sont traitées par Formspree dans le cadre de ce service. Sa propre politique de confidentialité et ses pratiques de conservation s’appliquent également. Ce site n’intègre actuellement aucun service tiers de mesure d’audience, de vérification des e-mails par DNS public ou de notification par e-mail du suivi des visiteurs.',
      },
      {
        title: '5. Partage des informations personnelles',
        text: 'Je ne vends pas vos informations personnelles et ne les communique pas à des organisations sans rapport avec votre demande à des fins de marketing. Formspree peut traiter certaines informations lorsque cela est nécessaire au fonctionnement du formulaire de contact. Les informations transmises ne sont pas utilisées à des fins sans rapport avec votre demande.',
      },
      {
        title: '6. Vos droits',
        text: 'Vous pouvez me contacter pour demander l’accès aux informations personnelles que vous avez fournies, faire rectifier des informations inexactes ou demander leur suppression. Ces demandes peuvent être soumises aux obligations légales applicables et aux informations conservées par les prestataires selon leurs propres politiques. Contactez-moi à l’adresse varfahnbulleh@gmail.com.',
      },
      {
        title: '7. Contenu du site et propriété intellectuelle',
        text: 'Les textes, photographies, documents, éléments graphiques, éléments de design et autres contenus originaux publiés sur ce site appartiennent à Varney D. Fahnbulleh, sauf indication contraire. Toute reproduction, redistribution, modification ou utilisation sans autorisation préalable est interdite, sauf dans les cas autorisés par la loi applicable.',
      },
      {
        title: '8. Contact',
        text: 'Pour toute question concernant cette politique de confidentialité ou le traitement de vos informations, contactez-moi à l’adresse varfahnbulleh@gmail.com.',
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