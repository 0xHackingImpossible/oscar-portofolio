import { useEffect, useState } from 'react'
import { profile } from '../data/content'
import { Arrow } from './Icons'

export default function Hero() {
  const [index, setIndex] = useState(0)

  // Cycle the highlighted stack in the headline
  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % profile.roles.length)
    }, 2600)
    return () => clearInterval(id)
  }, [])

  return (
    <section className="hero" id="top">
      <div className="shell hero__grid">
        <div>
          <p className="hero__badge reveal is-visible">
            <span className="hero__dot" />
            {profile.availability}
          </p>

          <h1 className="hero__title">
            <span>I build web apps</span>
            <br />
            <span>that pay for</span>
            <br />
            <span>themselves in </span>
            <span className="hero__rotator">
              <span key={index} className="hero__word grad-text">
                {profile.roles[index]}
              </span>
              <span className="hero__caret" />
            </span>
          </h1>

          <p className="hero__lede">{profile.tagline}</p>

          <div className="hero__cta">
            <a className="btn btn--primary" href="#contact">
              Start a project <Arrow />
            </a>
            <a className="btn btn--ghost" href="#work">
              See client results
            </a>
          </div>

          <div className="hero__meta">
            <span>{profile.location}</span>
            <span>6+ yrs · MERN · T3</span>
          </div>
        </div>

        <div className="hero__art">
          <CodeCard />
        </div>
      </div>
    </section>
  )
}

/** Decorative "developer" ornament — a stylised source window. */
function CodeCard() {
  return (
    <div className="window">
      <div className="window__bar">
        <span className="window__dot" />
        <span className="window__dot" />
        <span className="window__dot" />
        <span className="window__file">oscar.config.ts</span>
      </div>

      <pre className="window__body">
        <code>
          <span className="tok-com">// what you get, in one object</span>
          {'\n'}
          <span className="tok-key">export const</span> <span className="tok-fn">developer</span> ={' '}
          {'{'}
          {'\n'}
          {'  '}stack: [<span className="tok-str">&apos;MERN&apos;</span>,{' '}
          <span className="tok-str">&apos;T3&apos;</span>,{' '}
          <span className="tok-str">&apos;Next.js&apos;</span>],
          {'\n'}
          {'  '}experience: <span className="tok-num">6</span>,{' '}
          <span className="tok-com">// years</span>
          {'\n'}
          {'  '}dailyUsers: <span className="tok-num">300</span>,
          {'\n'}
          {'  '}mvpDelivery: <span className="tok-str">&apos;1–2 weeks&apos;</span>,
          {'\n'}
          {'  '}timezone: <span className="tok-str">&apos;yours&apos;</span>,
          {'\n'}
          {'  '}<span className="tok-fn">ship</span>: () =&gt;{' '}
          <span className="tok-str">&apos;on time, communicated&apos;</span>,
          {'\n'}
          {'}'}
        </code>
      </pre>
    </div>
  )
}
