
// Proper (not word-for-word) French. Technical terms, project names and personal names stay as they are.
export default {
  meta: {
    title: 'Varney D. Fahnbulleh | Ingénieur en applications web et mobiles',
    description: 'Portfolio de Varney D. Fahnbulleh, ingénieur en applications web et mobiles. Développement web, applications mobiles, génie logiciel et solutions numériques concrètes.',
  },

  nav: {
    home: 'Accueil',
    about: 'À propos',
    projects: 'Projets',
    skills: 'Compétences',
    experience: 'Expérience',
    contact: 'Contact',
    menu: 'Menu',
    main: 'Navigation principale',
    logo: 'Varney D. Fahnbulleh, accueil',
    language: 'Langue',
    toLight: 'Passer en mode clair',
    toDark: 'Passer en mode sombre',
  },

  hero: {
    iAm: 'Je suis',
    roles: [
      'Ingénieur en applications web et mobiles',
      'Designer UI/UX',
      "Spécialiste en automatisation par l'IA",
      'Formateur',
    ],
    intro: "Je développe des applications web et mobiles qui répondent à des besoins concrets. J'accorde une grande importance à la clarté des interfaces, à la qualité du code et aux technologies qui simplifient le quotidien.",
    projects: 'Découvrir mes projets',
    contact: 'Me contacter',
    photoAlt: 'Portrait de {name}',
    photoHint: 'Ajoutez votre photo : public/portrait.jpg',
    chips: ['Développement web', 'Applications mobiles', 'IA et automatisation'],
    caption: ['EST Salé', 'Rabat, Maroc'],
  },

  about: {
    eyebrow: 'À propos',
    headRole: 'ingénieur en applications web et mobiles.',
    statement: [
      '« Un logiciel ne vaut la peine d’être développé que s’il rend les tâches du quotidien',
      'plus faciles',
      '. »',
    ],
    p1: "Je m'appelle Varney. En tant qu'ingénieur en applications web et mobiles, je suis passionné par la création de solutions numériques qui répondent à des problèmes concrets. J'aime transformer des idées en applications fonctionnelles, en accordant une attention particulière à la qualité du code, à la conception des interfaces et à la fiabilité.",
    p2: "Mes centres d'intérêt couvrent le développement web et mobile, le génie logiciel, l'intelligence artificielle et l'automatisation. J'explore également la cybersécurité, tout en développant continuellement mes compétences et en expérimentant de nouvelles technologies pour concevoir des solutions toujours plus performantes, intelligentes et sécurisées.",
    close: "Pour progresser en tant qu'ingénieur, je crois qu'il faut continuer à apprendre, à créer et à explorer. Je vous invite à découvrir mon travail.",
    focus: [
      'Développement web',
      "Développement d'applications mobiles",
      'Génie logiciel',
      'Intelligence artificielle',
      'Automatisation',
      'Cybersécurité',
      'Technologie et innovation',
    ],
  },

  projects: {
    title: 'Projets en vedette',
    head: [
      'Quelques réalisations,',
      'conçues pour résoudre de vrais problèmes.',
    ],
    all: 'Tous',
    choose: 'Choisir un projet',
    prev: 'Projet précédent',
    next: 'Projet suivant',
    pause: 'Mettre le diaporama en pause',
    resume: 'Reprendre le diaporama',
    github: 'GitHub',
    live: 'Démo en ligne',
    soon: 'bientôt disponible',
    techTbd: 'Technologies à ajouter',
    shot: "Capture d'écran de {name}",
    placeholder: "Capture d'écran à ajouter : {path}",
    soonLink: 'lien-du-projet-bientot-disponible',
    items: {
      'Estimation of Devis': {
        category: 'Application web',
        description: "Une application web dédiée à la création de devis et d'estimations, avec accès par compte ou en mode invité, calculs automatiques, interface adaptative et export PDF ou impression.",
      },
      'Weather App': {
        category: 'Application web',
        description: "Une application météo qui présente les conditions actuelles et les prévisions dans une interface claire et facile à consulter.",
      },
      'Basketball Scoreboard': {
        category: 'Outil',
        description: "Un tableau d'affichage numérique permettant de suivre le score d'un match de basketball.",
      },
      'Personal Portfolio': {
        category: 'Site web',
        description: 'Mon portfolio : mon parcours, mes compétences techniques et mes projets réunis au même endroit.',
      },
    },
  },

  skills: {
    title: 'Technologies et compétences',
    head: [
      'Les outils que j’utilise pour développer,',
      'et ceux que je continue d’apprendre.',
    ],
    lead: "Les outils et technologies que j'utilise pour concevoir des applications web et mobiles. Un contour en pointillés indique une technologie que je suis encore en train d'apprendre.",
    usedIn: 'Utilisé dans',
    groups: {
      frontend: 'Frontend',
      backend: 'Backend et mobile',
      data: 'Bases de données et outils',
    },
  },

  experience: {
    head: [
      'Mes stages,',
      'et les projets auxquels j’ai contribué.',
    ],
    built: 'Réalisé pendant ce stage',
    soon: 'Les détails de mes stages seront bientôt disponibles.',
    educationTitle: 'Formation',
  },

  contact: {
    title: 'Restons en contact',
    head: [
      'Échangeons,',
      'sur vos projets et vos idées.',
    ],
    lead: "Vous avez un projet, une opportunité ou une question ? Envoyez-moi un message et je vous répondrai dès que possible.",
    name: 'Nom',
    email: 'E-mail',
    subject: 'Objet',
    message: 'Message',
    send: 'Envoyer le message',
    sending: 'Envoi en cours…',
    errors: {
      name: 'Veuillez saisir votre nom.',
      email: 'Veuillez saisir une adresse e-mail valide.',
      subject: 'Veuillez saisir un objet.',
      message: 'Veuillez écrire au moins 10 caractères.',
    },
    status: {
      sent: 'Message envoyé. Merci, je vous répondrai bientôt.',
      failed: "Le message n'a pas pu être envoyé. Veuillez réessayer ou me contacter directement par e-mail.",
      unconfigured: "Ce formulaire n'est pas encore connecté : aucun message n'a été envoyé. Veuillez me contacter directement par e-mail.",
    },
  },

  returnVisit: {
    title: 'Heureux de vous retrouver !',
    message: "C'est votre {visit} visite sur mon portfolio. Avez-vous une offre de stage ou une opportunité professionnelle à me proposer ? Je serais ravi d'en discuter avec vous !",
    cta: 'Me contacter',
    dismiss: 'Peut-être plus tard',
    close: 'Fermer le message de bienvenue',
  },

  footer: {
    thanks: "Merci de votre visite. Construisons ensemble quelque chose d'utile.",
    top: 'Retour en haut',
  },
}
