import { process } from '../data/content'

export default function Process() {
  return (
    <section className="section" id="process">
      <div className="shell">
        <div className="section-head reveal">
          <p className="eyebrow">How I work</p>
          <h2 className="section-title">From first call to live product</h2>
        </div>

        <div className="process__grid">
          {process.map((step, i) => (
            <article className="step reveal" key={step.step} style={{ '--delay': `${i * 90}ms` }}>
              <span className="step__num">{step.step}</span>
              <h3 className="step__title">{step.title}</h3>
              <p className="step__body">{step.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
