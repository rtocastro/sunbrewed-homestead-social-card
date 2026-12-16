import SunScene from './components/SunScene.jsx'
import LinkIcon from './components/LinkIcon.jsx'
import { website, links } from './links.js'

export default function App() {
  return (
    <main className="card">
      <header className="brand">
        <a className="wordmark" href={website} aria-label="Sunbrewed Homestead website">
          <span className="small-sun" aria-hidden="true">☀</span>
          <span>Sunbrewed <strong>Homestead</strong></span>
        </a>
        <p className="tagline">Growing community in Van Nuys, California.</p>
      </header>

      <SunScene />

      <nav className="links" aria-label="Connect with Sunbrewed">
        {links.map(({ id, className, title, description, href }) => (
          <a key={id} className={`link ${className}`.trim()} href={href}>
            <LinkIcon id={id} />
            <span className="link-copy">
              <strong>{title}</strong>
              <span>{description}</span>
            </span>
          </a>
        ))}
      </nav>

      <footer className="footer">
        <a href={website}>sunbrewedhomestead.org</a>
        <span className="dot" aria-hidden="true">·</span>
        <span>Grown together.</span>
      </footer>
    </main>
  )
}
