import Reveal from './Reveal'

// Shared section header: a numbered label, then a large two-tone headline (same style as About).
export default function SectionHead({ eyebrow, title, dim, children }) {
  return (
    <header className="shead">
      <Reveal as="p" className="eyebrow">{eyebrow}</Reveal>
      <Reveal as="h2" delay={0.05} className="about-head">{title} <span>{dim}</span></Reveal>
      {children}
    </header>
  )
}