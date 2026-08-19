import { profile } from '../data/content'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="shell footer__inner">
        <p>
          © {new Date().getFullYear()} {profile.name} — {profile.role}
        </p>
        <p>Thank you for considering my profile.</p>
      </div>
    </footer>
  )
}
