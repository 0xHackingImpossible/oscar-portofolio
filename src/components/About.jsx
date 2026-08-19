import { about } from '../data/content'
import { Check } from './Icons'

export default function About() {
  return (
    <section className="section" id="about">
      <div className="shell">
        <div className="section-head reveal">
          <p className="eyebrow">About me</p>
          <h2 className="section-title">
            Software that quietly <span className="grad-text">does its job</span>.
          </h2>
        </div>

        <div className="about__grid">
          <div className="about__body reveal">
            {about.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <ul className="about__list">
            {about.highlights.map((item, i) => (
              <li
                className="about__item reveal"
                key={item}
                style={{ '--delay': `${i * 90}ms` }}
              >
                <Check />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
