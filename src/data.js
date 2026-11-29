// Edit this file to update the site. Empty values (null) render as clearly marked placeholders.
export const profile = {
  name: 'Varney D. Fahnbulleh',
  title: 'Web & Mobile Applications Engineer',
  intro:
    'I build web and mobile applications that solve practical problems. I care about clear interfaces, clean code, and technology that makes everyday tasks easier.',
  portrait: `${import.meta.env.BASE_URL}portrait.jpg`, // e.g. '/portrait.webp' (put the file in /public)
  email: 'varfahnbulleh@gmail.com', // TODO: replace
  github: 'https://github.com/248World',
  linkedin: 'https://www.linkedin.com/in/varneyd-fahnbulleh', // TODO: replace
}

export const sections = ['home', 'about', 'projects', 'experience', 'skills', 'contact']

export const interests = [
  'Web development', 'Mobile application development', 'Software engineering',
  'Artificial intelligence and automation', 'Cybersecurity', 'Technology and innovation',
]

export const projects = [
  {
    name: 'Estimation of Devis', category: 'Web app',
    description: 'A web application for preparing estimates and quotations, with account and guest access, automatic calculations, a responsive layout, and PDF or print output.',
    tech: null, github: null, live: null, image: '/projects/estimation-of-devis.png',
  },
  {
    name: 'Weather App', category: 'Web app',
    description: 'A weather application that presents conditions and forecasts through a clean, easy-to-read interface.',
    tech: null, github: null, live: null, image: '/projects/weather-app.png',
  },
  {
    name: 'Basketball Scoreboard', category: 'Tool',
    description: 'A digital scoreboard for tracking the score of a basketball game.',
    tech: null, github: null, live: null, image: '/projects/basketball-scoreboard.png',
  },
  {
    name: 'Personal Portfolio', category: 'Website',
    description: 'This website: my background, technical skills, and projects in one place.',
    tech: ['React', 'Vite', 'Framer Motion'], github: 'https://github.com/248World/Portfolio', live: null, image: '/projects/personal-portfolio.png',
  },
]

export const skills = {
  used: [
    { name: 'HTML', icon: 'fa-brands fa-html5' },
    { name: 'CSS', icon: 'fa-brands fa-css3-alt' },
    { name: 'JavaScript', icon: 'fa-brands fa-js' },
    { name: 'PHP', icon: 'fa-brands fa-php' },
    { name: 'Java', icon: 'fa-brands fa-java' },
  ],
  learning: [
    { name: 'React', icon: 'fa-brands fa-react' },
    { name: 'Backend development', icon: 'fa-solid fa-server' },
    { name: 'Database management', icon: 'fa-solid fa-database' },
    { name: 'Mobile development', icon: 'fa-solid fa-mobile-screen-button' },
    { name: 'Artificial intelligence', icon: 'fa-solid fa-brain' },
    { name: 'Cybersecurity', icon: 'fa-solid fa-shield-halved' },
  ],
}

export const education = [
  {
    title: 'Web & Mobile Applications Engineering',
    place: 'École Supérieure de Technologie de Salé',
    detail: 'Université Mohammed V de Rabat, Morocco',
  },
]
