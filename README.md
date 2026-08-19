# Oscar — Portfolio

A single-page portfolio built with **React 18 + Vite**. No UI framework, no animation
library — the motion is CSS plus a couple of small hooks, so the whole bundle is ~52 kB gzipped.

## Run it

```bash
npm install     # already done
npm run dev     # http://localhost:5173
npm run build   # production build into dist/
npm run preview # preview the production build
```

## Where to edit things

**All copy lives in one file: [`src/data/content.js`](src/data/content.js).**
Change the text there and every section updates — you should rarely need to touch a component.

| What | Where |
| --- | --- |
| Name, tagline, email, social links | `profile` in `src/data/content.js` |
| Rotating words in the headline | `profile.roles` |
| The four stat counters | `stats` |
| About paragraphs + checklist | `about` |
| "If you choose me" cards | `services` |
| Client quotes | `testimonials` |
| Skill groups and pills | `skills` |
| Scrolling tech strip | `marquee` |
| How-I-work steps | `process` |
| Colours, fonts, spacing | `:root` in `src/styles/global.css` |

### Before you publish

`profile.email` and `profile.socials` in `src/data/content.js` are **placeholders**
(`you@yourdomain.com`, `github.com/your-handle`). Swap in your real details — those feed the
contact buttons and the footer.

## Structure

```
src/
  data/content.js        every word on the site
  hooks/
    useReveal.js         fade-up on scroll (IntersectionObserver)
    useCountUp.js        stat counters, animate once when seen
    useScrollSpy.js      highlights the current nav link
    useTheme.js          dark/light, saved to localStorage
  components/            one file per section
  styles/
    global.css           tokens, reset, buttons, reveal
    components.css       per-section styles
```

## Details worth knowing

- **Dark and light themes** — defaults to the visitor's OS setting, toggled in the nav,
  remembered in `localStorage`.
- **Accessible by default** — semantic landmarks, focus rings, `aria-label`s on icon
  buttons, and every animation disabled under `prefers-reduced-motion`.
- **Responsive** — one breakpoint set at 880–900px; the nav collapses to a drawer.
- **Deploy anywhere static** — `npm run build`, then upload `dist/` to Netlify, Vercel,
  GitHub Pages, or any host.
