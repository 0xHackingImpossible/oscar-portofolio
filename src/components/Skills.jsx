import { skills } from '../data/content'

export default function Skills() {
  return (
    <section className="section" id="skills">
      <div className="shell">
        <div className="section-head reveal">
          <p className="eyebrow">Toolkit</p>
          <h2 className="section-title">Highlight skills</h2>
          <p className="section-sub">
            Six years of picking the right tool rather than the newest one.
          </p>
        </div>

        <div className="skills__grid">
          {skills.map((set, i) => (
            <article
              className="card skillset reveal"
              key={set.group}
              style={{ '--delay': `${i * 80}ms` }}
            >
              <h3 className="skillset__title">
                <span className="skillset__num">{String(i + 1).padStart(2, '0')}</span>
                {set.group}
              </h3>
              <div className="pills">
                {set.items.map((item) => (
                  <span className="pill" key={item}>
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
