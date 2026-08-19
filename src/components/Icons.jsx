/* Small inline SVG set — no icon dependency, all stroke-based and themable. */

const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

export function Check({ className = 'check' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} aria-hidden="true">
      <circle cx="12" cy="12" r="9.2" opacity="0.35" />
      <path d="m8.2 12.3 2.6 2.6 5-5.4" />
    </svg>
  )
}

export function Arrow({ size = 17, rotate = 0 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      {...base}
      style={{ transform: `rotate(${rotate}deg)` }}
      aria-hidden="true"
    >
      <path d="M5 12h13M12.5 6l5.8 6-5.8 6" />
    </svg>
  )
}

export function Star({ size = 15 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="m12 2.6 2.9 5.9 6.5.95-4.7 4.6 1.1 6.45L12 17.45 6.2 20.5l1.1-6.45-4.7-4.6 6.5-.95z" />
    </svg>
  )
}

export function Sun({ size = 17 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} aria-hidden="true">
      <circle cx="12" cy="12" r="4.2" />
      <path d="M12 2.4v2.2M12 19.4v2.2M4.2 4.2l1.6 1.6M18.2 18.2l1.6 1.6M2.4 12h2.2M19.4 12h2.2M4.2 19.8l1.6-1.6M18.2 5.8l1.6-1.6" />
    </svg>
  )
}

export function Moon({ size = 17 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} aria-hidden="true">
      <path d="M20.5 14.3A8.6 8.6 0 0 1 9.7 3.5a8.6 8.6 0 1 0 10.8 10.8z" />
    </svg>
  )
}

export function Menu({ size = 18, open = false }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} aria-hidden="true">
      {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M3.5 7h17M3.5 12h17M3.5 17h17" />}
    </svg>
  )
}

export function ChevronUp({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} aria-hidden="true">
      <path d="m6 14.5 6-6 6 6" />
    </svg>
  )
}

/* Service icons, keyed by the `icon` field in content.js */
export function ServiceIcon({ name, size = 24 }) {
  const paths = {
    layers: (
      <>
        <path d="m12 3 8.5 4.6L12 12.2 3.5 7.6 12 3Z" />
        <path d="m3.5 12.2 8.5 4.6 8.5-4.6M3.5 16.6l8.5 4.6 8.5-4.6" />
      </>
    ),
    spark: (
      <>
        <path d="M12 3.2 13.9 9l5.8 1.9-5.8 1.9L12 18.6l-1.9-5.8L4.3 10.9 10.1 9 12 3.2Z" />
        <path d="M18.8 16.4l.7 2.1 2.1.7-2.1.7-.7 2.1-.7-2.1-2.1-.7 2.1-.7.7-2.1Z" />
      </>
    ),
    rocket: (
      <>
        <path d="M13.4 4.6c3-2.2 6.4-2 6.4-2s.2 3.4-2 6.4l-2.4 3.3-5.3-5.3 3.3-2.4Z" />
        <path d="m10.1 7 -3.6.8-2.1 3 3.2 1M17 13.9l-.8 3.6-3 2.1-1-3.2" />
        <path d="m6.3 17.7-2 2M9 19.5l-1.4 1.4M4.5 15l-1.4 1.4" />
      </>
    ),
    chat: (
      <>
        <path d="M20.5 12.6c0 3.9-3.8 7-8.5 7a10 10 0 0 1-2.6-.34L4.2 20.7l1.3-3.6a6.5 6.5 0 0 1-2-4.5c0-3.9 3.8-7 8.5-7s8.5 3.1 8.5 7Z" />
        <path d="M8.6 12.5h.01M12 12.5h.01M15.4 12.5h.01" />
      </>
    ),
  }

  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} aria-hidden="true">
      {paths[name] ?? paths.layers}
    </svg>
  )
}
