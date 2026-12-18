import { useEffect, useRef, useState, useCallback } from 'react'
import { stories, habits } from './data.js'

const reduceMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const storyById = Object.fromEntries(stories.map((s) => [s.id, s]))
export const habitById = Object.fromEntries(habits.map((h) => [h.id, h]))

/* ---------- reading state, shared by both pages ---------- */

const KEY = 'wei-portfolio-read'
export function useReadStories() {
  const [read, setRead] = useState(() => {
    try {
      return new Set(JSON.parse(localStorage.getItem(KEY) || '[]'))
    } catch {
      return new Set()
    }
  })
  const markRead = useCallback((id) => {
    setRead((prev) => {
      if (prev.has(id)) return prev
      const next = new Set(prev).add(id)
      try {
        localStorage.setItem(KEY, JSON.stringify([...next]))
      } catch {
        /* private mode: keep it in memory */
      }
      return next
    })
  }, [])
  return [read, markRead]
}

/* ---------- page chrome ---------- */

export function ScrollProgress() {
  const [p, setP] = useState(0)
  useEffect(() => {
    const on = () => {
      const h = document.documentElement
      const max = h.scrollHeight - h.clientHeight
      setP(max > 0 ? h.scrollTop / max : 0)
    }
    on()
    window.addEventListener('scroll', on, { passive: true })
    window.addEventListener('resize', on)
    return () => {
      window.removeEventListener('scroll', on)
      window.removeEventListener('resize', on)
    }
  }, [])
  return <div className="scroll-progress" style={{ transform: `scaleX(${p})` }} aria-hidden="true" />
}

/** The theme lives on <html data-theme> (set before paint by each page's inline script); this tracks it. */
function useTheme() {
  const root = document.documentElement
  const [theme, setThemeState] = useState(root.dataset.theme || 'light')
  useEffect(() => {
    const mo = new MutationObserver(() => setThemeState(root.dataset.theme || 'light'))
    mo.observe(root, { attributes: true, attributeFilter: ['data-theme'] })
    return () => mo.disconnect()
  }, [root])
  const setTheme = (t) => {
    root.dataset.theme = t
    try { localStorage.setItem('theme', t) } catch { /* storage blocked: the choice lasts until reload */ }
  }
  return [theme, setTheme]
}

function ThemeToggle() {
  const [theme, setTheme] = useTheme()
  const next = theme === 'dark' ? 'light' : 'dark'
  return (
    <button type="button" className="theme-toggle" onClick={() => setTheme(next)}
      aria-label={`Switch to ${next} mode`} title={`Switch to ${next} mode`}>
      {theme === 'dark' ? (
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
          <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />
        </svg>
      )}
    </button>
  )
}

export function Nav({ home = '', active }) {
  const items = [
    ['work', 'Work'],
    ['stories', 'Stories'],
    ['projects', 'Projects'],
    ['research', 'Research'],
    ['contact', 'Contact'],
  ]
  return (
    <header className="nav">
      <div className="wrap nav-inner">
        <a className="brand" href={home || '#top'}>
          <span className="brand-mark" aria-hidden="true">W</span> Wei Cheng Chao
        </a>
        <nav aria-label="Sections">
          {items.map(([id, label]) => (
            <a key={id} href={`${home}#${id}`} className={active === id ? 'on' : undefined}>
              {label}
            </a>
          ))}
        </nav>
        <ThemeToggle />
      </div>
    </header>
  )
}

/** Fades a block in the first time it scrolls into view. */
export function Reveal({ as: Tag = 'div', className = '', children, ...rest }) {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || reduceMotion() || !('IntersectionObserver' in window)) return setShown(true)
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true)
          io.disconnect()
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <Tag ref={ref} className={`reveal ${shown ? 'in' : ''} ${className}`} {...rest}>
      {children}
    </Tag>
  )
}

/** Which section is on screen, for the nav highlight. */
export function useActiveSection(ids) {
  const [active, setActive] = useState(null)
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id))
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [ids])
  return active
}

/* ---------- numbers ---------- */

function useInView(ref) {
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) return setInView(true)
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setInView(true)
        io.disconnect()
      }
    })
    io.observe(el)
    return () => io.disconnect()
  }, [ref])
  return inView
}

const fmt = (n, decimals = 0) =>
  n.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })

/** A result tile: the number runs from "before" to "after", and a bar shrinks or grows with it. */
export function MetricTile({ m, onOpen }) {
  const ref = useRef(null)
  const inView = useInView(ref)
  const [t, setT] = useState(0)
  useEffect(() => {
    if (!inView) return
    if (reduceMotion()) return setT(1)
    let raf
    const start = performance.now()
    const dur = 1600
    const tick = (now) => {
      const x = Math.min(1, (now - start) / dur)
      setT(1 - Math.pow(1 - x, 3))
      if (x < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView])

  const value = m.from + (m.to - m.from) * t
  const unit = m.unit || ''
  const max = Math.max(m.from, m.to) || 1
  const width = m.countUp ? (value / max) * 100 : Math.max((value / max) * 100, 0)
  const story = storyById[m.story]

  return (
    <button ref={ref} type="button" className="metric" onClick={() => onOpen(m.story)}>
      {!m.countUp && (
        <span className="metric-was">
          was <s>{fmt(m.from)}{unit}</s>
        </span>
      )}
      <b className="metric-num">
        {fmt(value, m.decimals || 0)}
        {unit}
      </b>
      <span className="metric-bar" aria-hidden="true">
        <span style={{ width: `${width}%` }} className={m.countUp ? 'up' : ''} />
      </span>
      <span className="metric-label">{m.label}</span>
      <span className="metric-cta">Read the story: {story.title} →</span>
    </button>
  )
}

/* ---------- habits and stories ---------- */

export function HabitPicker({ value, onChange, counts }) {
  return (
    <div className="habits" role="group" aria-label="Filter stories by habit">
      {habits.map((h) => {
        const on = value === h.id
        return (
          <button
            key={h.id}
            type="button"
            className={`habit ${on ? 'on' : ''}`}
            aria-pressed={on}
            onClick={() => onChange(on ? null : h.id)}
          >
            <span className="habit-num">{h.num}</span>
            <span className="habit-name">{h.name}</span>
            <span className="habit-desc">{h.desc}</span>
            <span className="habit-count">{counts[h.id]} stories</span>
          </button>
        )
      })}
    </div>
  )
}

export const habitCounts = Object.fromEntries(
  habits.map((h) => [h.id, stories.filter((s) => s.habits.includes(h.id)).length]),
)

export function StoryCard({ s, read, onOpen }) {
  return (
    <button type="button" className={`story-card ${read ? 'read' : ''}`} onClick={() => onOpen(s.id)}>
      <span className="story-card-top">
        <span className="tags">
          {s.tags.map((t) => (
            <span className="tag" key={t}>{t}</span>
          ))}
        </span>
        {read && <span className="read-mark">Read</span>}
      </span>
      <b className="story-card-metric">{s.metric}</b>
      <span className="story-card-metric-label">{s.metricLabel}</span>
      <span className="story-card-title">{s.title}</span>
      {s.hook && <span className="story-card-hook">{s.hook}</span>}
      <span className="story-card-meta">
        {readingMinutes(s)} min read · {s.habits.map((h) => habitById[h].name).join(' · ')}
      </span>
    </button>
  )
}

export const readingMinutes = (s) =>
  Math.max(1, Math.ceil([...s.paragraphs, s.lesson || ''].join(' ').split(/\s+/).length / 230))

export function ReadMeter({ read, total = stories.length }) {
  const n = stories.filter((s) => read.has(s.id)).length
  return (
    <div className="read-meter" aria-live="polite">
      <div className="read-meter-dots" aria-hidden="true">
        {stories.map((s) => (
          <span key={s.id} className={read.has(s.id) ? 'on' : ''} />
        ))}
      </div>
      <span>
        {n === 0 && `${total} short stories, about ${stories.reduce((a, s) => a + readingMinutes(s), 0)} minutes in all.`}
        {n > 0 && n < total && `You've read ${n} of ${total}.`}
        {n === total && `You've read all ${total}. Thank you for reading.`}
      </span>
    </div>
  )
}

/** The full text of one story. Used inside the reader and on the stories page. */
export function StoryBody({ s, headingLevel = 2 }) {
  const H = `h${headingLevel}`
  return (
    <>
      <div className="tags">
        {s.tags.map((t) => (
          <span className="tag" key={t}>{t}</span>
        ))}
      </div>
      <H className="story-title">{s.title}</H>
      <div className="story-metric">
        <b>{s.metric}</b>
        <span>{s.metricLabel}</span>
      </div>
      <div className="story-text">
        {s.paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
      {s.lesson && (
        <p className="lesson">
          <span className="lesson-label">What I do now</span>
          {s.lesson}
        </p>
      )}
    </>
  )
}

/** A full-screen reader for one story, with next and previous. */
export function StoryReader({ id, order, onClose, onGo, markRead, read }) {
  const s = storyById[id]
  const panel = useRef(null)
  const endRef = useRef(null)
  const i = order.indexOf(id)
  const prev = i > 0 ? order[i - 1] : null
  const next = i < order.length - 1 ? order[i + 1] : null
  const nextUnread = order.find((x) => !read.has(x) && x !== id)

  useEffect(() => {
    panel.current?.scrollTo(0, 0)
    panel.current?.focus()
  }, [id])

  // Count a story as read once its last paragraph has been on screen.
  useEffect(() => {
    const el = endRef.current
    if (!el || !('IntersectionObserver' in window)) return markRead(id)
    const io = new IntersectionObserver(([e]) => e.isIntersecting && markRead(id), { root: panel.current })
    io.observe(el)
    return () => io.disconnect()
  }, [id, markRead])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight' && next) onGo(next)
      if (e.key === 'ArrowLeft' && prev) onGo(prev)
    }
    window.addEventListener('keydown', onKey)
    document.body.classList.add('locked')
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.classList.remove('locked')
    }
  }, [onClose, onGo, next, prev])

  return (
    <div className="reader-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <article
        className="reader"
        role="dialog"
        aria-modal="true"
        aria-label={s.title}
        tabIndex={-1}
        ref={panel}
      >
        <div className="reader-bar">
          <span>
            Story {i + 1} of {order.length} · {readingMinutes(s)} min
          </span>
          <button type="button" className="icon-btn" onClick={onClose}>
            Close
          </button>
        </div>
        <div className="reader-body">
          <StoryBody s={s} />
          <div ref={endRef} />
          <div className="reader-nav">
            <button type="button" className="btn" disabled={!prev} onClick={() => prev && onGo(prev)}>
              ← {prev ? storyById[prev].title : 'Previous'}
            </button>
            {next ? (
              <button type="button" className="btn primary" onClick={() => onGo(next)}>
                Next: {storyById[next].title} →
              </button>
            ) : nextUnread ? (
              <button type="button" className="btn primary" onClick={() => onGo(nextUnread)}>
                One you haven&apos;t read: {storyById[nextUnread].title} →
              </button>
            ) : (
              <a className="btn primary" href="#contact" onClick={onClose}>
                That&apos;s all of them. Let&apos;s talk →
              </a>
            )}
          </div>
        </div>
      </article>
    </div>
  )
}

/** Opens a story from the URL hash (#story-failures) and keeps the hash in step. */
export function useStoryHash() {
  const parse = () => {
    const m = window.location.hash.match(/^#story-([\w-]+)$/)
    return m && storyById[m[1]] ? m[1] : null
  }
  const [open, setOpen] = useState(parse)
  useEffect(() => {
    const on = () => setOpen(parse())
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  const go = useCallback((id) => {
    if (id) history.replaceState(null, '', `#story-${id}`)
    else history.replaceState(null, '', window.location.pathname + window.location.search)
    setOpen(id)
  }, [])
  return [open, go]
}

/* ---------- ocean pieces ---------- */

const wavePath = (y, amp, length, width = 2400) => {
  let d = `M0 ${y}`
  let up = true
  for (let x = 0; x < width; x += length) {
    d += ` Q${x + length / 2} ${up ? y - amp : y + amp} ${x + length} ${y}`
    up = !up
  }
  return `${d} V140 H0 Z`
}

/** Three layers of swell drifting at different speeds. Purely decorative. */
export function Swell({ className = '', children }) {
  return (
    <div className={`swell ${className}`} aria-hidden={children ? undefined : 'true'}>
      <svg viewBox="0 0 2400 140" preserveAspectRatio="none" aria-hidden="true">
        <path className="swell-a" d={wavePath(58, 14, 150)} />
        <path className="swell-b" d={wavePath(82, 11, 120)} />
        <path className="swell-c" d={wavePath(104, 8, 100)} />
      </svg>
      {children && <div className="swell-text">{children}</div>}
    </div>
  )
}

/** The contribution ocean drawn by the GitHub profile's workflow, refreshed every 12 hours. */
export function TideChart() {
  const base = 'https://raw.githubusercontent.com/CHAOLIN99/CHAOLIN99/output/'
  const [theme] = useTheme()
  return (
    <a className="tide" href="https://github.com/CHAOLIN99" target="_blank" rel="noopener">
      <img src={`${base}ocean-${theme === 'dark' ? 'dark' : 'light'}.svg`} loading="lazy" width="830" height="260"
        alt="My GitHub contributions for the last year, drawn as an ocean swell with a surfer riding the crest" />
    </a>
  )
}

export function Footer({ text = '© 2026 Wei Cheng Chao' }) {
  return (
    <footer className="site-footer">
      <Swell />
      <div className="footer-band">
        <p className="mahalo">Mahalo for stopping by</p>
        <p className="copy">{text}</p>
      </div>
    </footer>
  )
}
