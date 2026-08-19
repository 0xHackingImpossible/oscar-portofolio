import { profile } from '../data/content'
import { Arrow } from './Icons'

export default function Contact() {
  return (
    <section className="section" id="contact">
      <div className="shell">
        <div className="contact__card reveal">
          <div className="contact__inner">
            <p className="eyebrow">Contact</p>

            <h2 className="contact__title">
              Let&rsquo;s build something that <span className="grad-text">saves you time</span>
            </h2>

            <p className="contact__sub">
              Tell me what your team does by hand today. I&rsquo;ll tell you honestly whether
              software is worth building for it — and what it would take.
            </p>

            <div className="contact__actions">
              <a className="btn btn--primary" href={`mailto:${profile.email}`}>
                {profile.email} <Arrow rotate={-45} />
              </a>
              {profile.socials.map((s) => (
                <a
                  className="btn btn--ghost"
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  {s.label}
                </a>
              ))}
            </div>

            <p className="contact__note">
              Usually replies same day · {profile.location}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
