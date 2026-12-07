
const asset = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`

export const profile = {
  name: 'Varney D. Fahnbulleh',
  title: 'Web & Mobile Applications Engineer',
  intro:
    'I build web and mobile applications that solve practical problems. I care about clear interfaces, clean code, and technology that makes everyday tasks easier.',
  portrait: asset('portrait.jpeg'),
  email: 'varfahnbulleh@gmail.com',
  github: 'https://github.com/248World',
  linkedin: 'https://www.linkedin.com/in/varney-d-fahnbulleh-784449281',
}

export const sections = [
  'home',
  'about',
  'projects',
  'experience',
  'skills',
  'contact',
]

export const interests = [
  'Web development',
  'Mobile application development',
  'Software engineering',
  'Artificial intelligence and automation',
  'Cybersecurity',
  'Technology and innovation',
]

export const projects = [
  {
    name: 'CipherNest',
    category: 'Web app',
    description:
      'A browser-based encryption and decryption application designed to protect sensitive information using modern cryptographic techniques, including AES-256-GCM.',
    tech: ['JavaScript', 'Web Crypto API', 'AES-256-GCM'],
    github: 'https://github.com/248World/Encryption_Decryption',
    live: 'https://ciphernest-security.vercel.app',
    image: asset('projects/ciphernest.png'),
    demoVideo: null,
  },
  {
    name: 'Estimation de Devis',
    category: 'Web app',
    description:
      'A web-based quotation management application that allows users to create and manage estimates, calculate costs, and generate professional quotations for clients.',
    tech: ['PHP', 'JavaScript', 'MySQL', 'HTML', 'CSS'],
    github: 'https://github.com/248World/Estimation-Devis-',
    live: null,
    image: asset('projects/Devis.png'),
    demoVideo: null,
  },
  {
    name: 'iClinika',
    category: 'Mobile app',
    description:
      'A Flutter-based mobile application integrated with the iClinika PHP web platform through REST APIs, enabling mobile access to the platform’s services and shared backend data.',
    tech: ['Flutter', 'Dart', 'PHP', 'REST API'],
    github: 'https://github.com/248World/iclinika-parallel-mobile',
    image: asset('projects/iclinika.jpeg'),
    demoVideo: asset('videos/iclinika.mp4'),
  },
  {
    name: 'n8n Agile Automations',
    category: 'Automation',
    description:
      'A collection of free, n8n-powered workflow automations for Agile teams, covering daily standups, sprint retrospectives, burndown charts, impediment tracking, and AI-powered agents for backlog refinement and sprint planning.',
    tech: [
      'n8n',
      'Workflow Automation',
      'Agile',
      'AI Agents',
      'REST API',
    ],
    github: 'https://github.com/248World/n8n-agile-automations',
    live: null,
    image: asset('projects/n8n-agile-automations.png'),
    demoVideo: null,
  },
  {
    name: 'OpenCV Image Processing',
    category: 'Computer Vision',
    description:
      'A collection of image processing applications developed using C++ and OpenCV, exploring practical computer vision techniques and image manipulation.',
    tech: [
      'C++',
      'OpenCV',
      'Computer Vision',
      'Image Processing',
    ],
    github:
      'https://github.com/248World/Applications-on-Image-Processing-in-Open-CV-with-C-',
    live: null,
    image: asset('projects/opencv-image-processing.png'),
    demoVideo: null,
  },
  {
    name: 'Personal Portfolio',
    category: 'Website',
    description:
      'My personal portfolio website, presenting my professional background, technical skills, experience, and selected development projects.',
    tech: ['React', 'Vite', 'Framer Motion'],
    github: 'https://github.com/248World/Portfolio',
    live: null,
    image: asset('projects/personal-portfolio.png'),
    demoVideo: null,
  },
  {
    name: 'Wise School',
    category: 'Mobile app',
    description:
      'A school management mobile application developed with Flutter and Firebase, using cloud services for authentication and data management.',
    tech: [
      'Flutter',
      'Dart',
      'Firebase',
      'Provider',
      'Cloud Firestore',
    ],
    github: 'https://github.com/248World/wise_school',
    live: null,
    image: asset('projects/wise-school.png'),
    demoVideo: null,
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
