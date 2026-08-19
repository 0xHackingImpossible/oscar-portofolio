import { marquee } from '../data/content'

/** Infinite tech strip. The track is duplicated so the loop has no seam. */
export default function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      {[0, 1].map((copy) => (
        <div className="marquee__track" key={copy}>
          {marquee.map((item) => (
            <span className="marquee__item" key={`${copy}-${item}`}>
              {item}
            </span>
          ))}
        </div>
      ))}
    </div>
  )
}
