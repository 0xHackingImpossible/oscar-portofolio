import { useEffect, useState } from 'react'
import { nav, profile } from '../data/content'
import { useScrollSpy } from '../hooks/useScrollSpy'
import { Menu, Moon, Sun } from './Icons'

const SECTION_IDS = nav.map((n) => n.href.slice(1))

export default function Nav({ theme, onToggleTheme }) {
  const [stuck, setStuck] = useState(false)
  const [open, setOpen] = useState(false)
  const active = useScrollSpy(SECTION_IDS)

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close the drawer when the viewport grows past the mobile breakpoint
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 881px)')
    const onChange = (e) => e.matches && setOpen(false)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  return (
    <header className={`nav ${stuck ? 'nav--stuck' : ''}`}>
      <div className="shell nav__inner">
        <a href="#top" className="nav__logo" onClick={() => setOpen(false)}>
          <span className="nav__mark">{profile.name.charAt(0)}</span>
          <span>
            {profile.name}
          </span>
        </a>

        <nav aria-label="Primary">
          <ul className="nav__links">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={`nav__link ${active === item.href.slice(1) ? 'is-active' : ''}`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="nav__actions">
          <button
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          >
            {theme === 'dark' ? <Sun /> : <Moon />}
          </button>

          <a className="btn btn--primary" href="#contact">
            Let&rsquo;s talk
          </a>

          <button
            className="icon-btn nav__toggle"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            <Menu open={open} />
          </button>
        </div>
      </div>

      <div className={`nav__drawer ${open ? 'is-open' : ''}`}>
        {nav.map((item) => (
          <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
            {item.label}
          </a>
        ))}
        <a href="#contact" onClick={() => setOpen(false)} style={{ color: 'var(--violet)' }}>
          Start a project →
        </a>
      </div>
    </header>
  )
}
