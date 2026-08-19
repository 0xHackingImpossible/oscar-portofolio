import { stats } from '../data/content'
import { useCountUp } from '../hooks/useCountUp'

export default function Stats() {
  return (
    <div className="shell" style={{ marginTop: 'clamp(3rem, 7vw, 5rem)' }}>
      <div className="stats reveal">
        {stats.map((stat) => (
          <Stat key={stat.label} {...stat} />
        ))}
      </div>
    </div>
  )
}

function Stat({ value, suffix, label }) {
  const [ref, current] = useCountUp(value)

  return (
    <div className="stat" ref={ref}>
      <div className="stat__value">
        <span className="grad-text">{current}</span>
        <span className="grad-text">{suffix}</span>
      </div>
      <p className="stat__label">{label}</p>
    </div>
  )
}
