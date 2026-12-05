import { useEffect, useMemo, useRef, useState } from 'react'
import wave from './wave.jpg'
import { stories, storiesIntro, howIWork, storiesClosing, links } from './data.js'
import {
  ScrollProgress, Nav, HabitPicker, habitCounts, ReadMeter, StoryBody, useReadStories, readingMinutes, Footer,
} from './components.jsx'

/** One story on the long page. It counts as read once its end scrolls into view. */
function InlineStory({ s, markRead, read }) {
  const end = useRef(null)
  useEffect(() => {
    const el = end.current
    if (!el || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(([e]) => e.isIntersecting && markRead(s.id))
    io.observe(el)
    return () => io.disconnect()
  }, [s.id, markRead])
  return (
    <article className={`story ${read ? 'read' : ''}`} id={s.id}>
      <StoryBody s={s} />
      <div ref={end} />
      <p className="back"><a href="#top">Back to all stories ↑</a></p>
    </article>
  )
}

export default function StoriesPage() {
  const [read, markRead] = useReadStories()
  const [habit, setHabit] = useState(null)
  const shown = useMemo(() => (habit ? stories.filter((s) => s.habits.includes(habit)) : stories), [habit])

  // The page is drawn after load, so jump to #failures and friends once it exists.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1))
    if (!id) return
    document.getElementById(id)?.scrollIntoView({ behavior: 'instant', block: 'start' })
  }, [])

  return (
    <>
      <ScrollProgress />
      <a className="skip" href="#main">Skip to content</a>
      <Nav home="index.html" active="stories" />
      <main id="main">
        <section id="top" className="wrap section stories-head">
          <p><a href="index.html">← Portfolio</a></p>
          <div className="wave-banner wave-banner-tall" style={{ backgroundImage: `url(${wave})` }}>
            <div className="wave-banner-text">
              <p className="wave-kicker">Stories from production</p>
              <h1 className="wave-title">How I work through hard problems</h1>
            </div>
          </div>
          {storiesIntro.map((p) => <p className="lead" key={p}>{p}</p>)}
        </section>

        <section className="wrap section-tight" aria-labelledby="habits-h">
          <p className="kicker">The habits that keep showing up</p>
          <h2 id="habits-h">Reading the water</h2>
          <p className="section-lead">Pick a habit to see the stories where it mattered.</p>
          <HabitPicker value={habit} onChange={setHabit} counts={habitCounts} />
          <ReadMeter read={read} />
          <ol className="toc">
            {shown.map((s) => (
              <li key={s.id} className={read.has(s.id) ? 'read' : ''}>
                <a href={`#${s.id}`}>
                  <b>{s.metric}</b>
                  <span>{s.title}</span>
                  <em>{read.has(s.id) ? 'Read' : `${readingMinutes(s)} min`}</em>
                </a>
              </li>
            ))}
          </ol>
        </section>

        <section className="wrap stories-list">
          {shown.map((s) => (
            <InlineStory key={s.id} s={s} markRead={markRead} read={read.has(s.id)} />
          ))}
        </section>

        <section id="contact" className="wrap section contact">
          <h2>How I like to work</h2>
          <p>{howIWork}</p>
          <p>{storiesClosing}</p>
          <div className="cta">
            <a className="btn primary" href={links.email}>Email me</a>
            <a className="btn" href={links.linkedin} target="_blank" rel="noopener">LinkedIn</a>
            <a className="btn" href="index.html">Back to portfolio</a>
          </div>
        </section>
      </main>
      <Footer text="Thank you for reading. © 2026 Wei Cheng Chao" />
    </>
  )
}
