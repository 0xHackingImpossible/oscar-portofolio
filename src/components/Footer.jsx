import { profile } from '../data/content'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="shell footer__inner">
        <p>
          © {new Date().getFullYear()} {profile.name} — {profile.role}
        </p>
        <nav className="footer__links" aria-label="Social">
          {profile.socials.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noreferrer">
              {s.label}
            </a>
          ))}
        </nav>
        <p>Thank you for considering my profile.</p>
      </div>
    </footer>
  )
}
