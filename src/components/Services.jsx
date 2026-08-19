import { services } from '../data/content'
import { ServiceIcon } from './Icons'

export default function Services() {
  // Let the hover glow follow the pointer across each card
  const trackPointer = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
  }

  return (
    <section className="section" id="services">
      <div className="shell">
        <div className="section-head reveal">
          <p className="eyebrow">What you get</p>
          <h2 className="section-title">If you choose me for your project</h2>
          <p className="section-sub">
            Four ways I tend to be useful — pick the one that matches where your product is
            right now.
          </p>
        </div>

        <div className="services__grid">
          {services.map((service, i) => (
            <article
              className="card service reveal"
              key={service.id}
              onMouseMove={trackPointer}
              style={{ '--delay': `${i * 90}ms` }}
            >
              <div className="service__icon">
                <ServiceIcon name={service.icon} />
              </div>
              <h3 className="service__title">{service.title}</h3>
              <p className="service__body">{service.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
