import { useEffect, useState } from 'react'

/** Thin gradient bar across the top showing how far down the page you are. */
export default function ScrollProgress() {
  const [ratio, setRatio] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setRatio(max > 0 ? window.scrollY / max : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return <div className="progress" style={{ transform: `scaleX(${ratio})` }} />
}
