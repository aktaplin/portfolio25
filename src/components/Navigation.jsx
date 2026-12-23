import { identity } from '../content/profile'
import { SITE_BASE } from '../siteUrls'

const SECTIONS = [
  { id: 'work',    label: 'Work' },
  { id: 'about',   label: 'About' },
  { id: 'contact', label: 'Contact' }
]

export default function Navigation() {
  // On the homepage, glide to the section. Case studies are a separate page, so
  // there the link is followed normally.
  const handleSectionClick = (e, id) => {
    const target = document.getElementById(id)
    if (!target) return
    e.preventDefault()
    target.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <header className="site-header">
        <div className="wrap header-inner">
          <a href={SITE_BASE} className="wordmark">
            <div className="wdot"></div>
            {identity.name}
          </a>
          <nav className="nav-links" aria-label="Sections">
            {SECTIONS.map(({ id, label }) => (
              <a
                key={id}
                href={`${SITE_BASE}#${id}`}
                className="nav-link"
                onClick={(e) => handleSectionClick(e, id)}
              >
                {label}
              </a>
            ))}
          </nav>
        </div>
      </header>
    </>
  )
}
