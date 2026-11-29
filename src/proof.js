// The evidence behind your skills. Edit only this file; no other code needs to change.

// For each badge, list the exact project names (as written in src/data.js) where you used it.
// A badge with a project becomes a link that jumps to that project.
export const skillProjects = {
  React: ['Personal Portfolio'],
  JavaScript: ['Personal Portfolio'],
  HTML5: ['Personal Portfolio'],
  CSS3: ['Personal Portfolio'],
  // PHP: ['Project name'],
  // Java: ['Project name'],
}

// The Skills section. Keep only what you can talk about in an interview.
// learning: true  -> shown with a dashed outline ("still learning")
// bg / fg         -> badge color and text color
export const stack = [
  {
    id: 'frontend',
    items: [
      { name: 'React', icon: 'fa-brands fa-react', bg: '#20232a', fg: '#61dafb', learning: true },
      { name: 'JavaScript', icon: 'fa-brands fa-js', bg: '#f7df1e', fg: '#000' },
      { name: 'HTML5', icon: 'fa-brands fa-html5', bg: '#e34f26' },
      { name: 'CSS3', icon: 'fa-brands fa-css3-alt', bg: '#1572b6' },
      { name: 'Bootstrap', icon: 'fa-brands fa-bootstrap', bg: '#563d7c' },
    ],
  },
  {
    id: 'backend',
    items: [
      { name: 'Node.js', icon: 'fa-brands fa-node-js', bg: '#339933' },
      { name: 'Java', icon: 'fa-brands fa-java', bg: '#ed8b00' },
      { name: 'Spring Boot', icon: 'fa-solid fa-leaf', bg: '#6db33f' },
      { name: 'Python', icon: 'fa-brands fa-python', bg: '#3776ab' },
      { name: 'PHP', icon: 'fa-brands fa-php', bg: '#777bb4' },
      { name: 'Android', icon: 'fa-brands fa-android', bg: '#3ddc84', fg: '#000' },
      { name: 'Flutter', icon: 'fa-solid fa-feather-pointed', bg: '#02569b' },
      { name: 'React Native', icon: 'fa-brands fa-react', bg: '#20232a', fg: '#61dafb' },
      { name: 'C++', icon: 'fa-solid fa-code', bg: '#00599c' },
      { name: 'Qt', icon: 'fa-solid fa-display', bg: '#41cd52', fg: '#000', learning: true },
    ],
  },
  {
    id: 'data',
    items: [
      { name: 'MySQL', icon: 'fa-solid fa-database', bg: '#4479a1' },
      { name: 'PostgreSQL', icon: 'fa-solid fa-database', bg: '#336791' },
      { name: 'Linux', icon: 'fa-brands fa-linux', bg: '#fcc624', fg: '#000' },
      { name: 'AWS', icon: 'fa-brands fa-aws', bg: '#232f3e' },
      { name: 'Docker', icon: 'fa-brands fa-docker', bg: '#2496ed' },
      { name: 'Figma', icon: 'fa-brands fa-figma', bg: '#f24e1e' },
      { name: 'Git', icon: 'fa-brands fa-git-alt', bg: '#f05032' },
      { name: 'Jira', icon: 'fa-brands fa-jira', bg: '#0052cc' },
      { name: 'n8n', icon: 'fa-solid fa-diagram-project', bg: '#ea4b71' },
    ],
  },
]

// Real roles only: internships, freelance work, practical projects.
// The Experience card appears on the page automatically once this list has entries.
export const experience = [
  // { role: 'Web developer intern', company: 'Company name', period: '2026', summary: 'What you built or did.' },
]