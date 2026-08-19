import { testimonials } from '../data/content'
import { Star } from './Icons'

export default function Testimonials() {
  return (
    <section className="section" id="work">
      <div className="shell">
        <div className="section-head reveal">
          <p className="eyebrow">Client feedback</p>
          <h2 className="section-title">
            Results and feedback from <span className="grad-text">real projects</span>
          </h2>
          <p className="section-sub">
            The work behind each quote is listed underneath it — what was delivered, and how
            fast.
          </p>
        </div>

        <div className="quotes">
          {testimonials.map((t, i) => (
            <figure
              className="card quote reveal"
              key={t.meta}
              style={{ '--delay': `${i * 110}ms` }}
            >
              <div className="quote__mark">&ldquo;</div>
              <div className="stars" aria-label="5 out of 5">
                {Array.from({ length: 5 }, (_, s) => (
                  <Star key={s} />
                ))}
              </div>
              <blockquote className="quote__text">{t.quote}</blockquote>
              <figcaption>
                <p className="quote__outcome">{t.outcome}</p>
                <p className="quote__meta">{t.meta}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
