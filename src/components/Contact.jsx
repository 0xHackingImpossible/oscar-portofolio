import { profile } from '../data/content'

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

            <p className="contact__note">
              Usually replies same day · {profile.location}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
