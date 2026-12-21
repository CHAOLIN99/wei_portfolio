import { useEffect, useMemo, useState } from 'react'
import portrait from './wei.jpg'
import wave from './wave.jpg'
import {
  hero, quickFacts, metrics, jobs, projects, publication, education, tools, closing, links, stories,
} from './data.js'
import {
  ScrollProgress, Nav, Reveal, MetricTile, HabitPicker, habitCounts, StoryCard, ReadMeter,
  StoryReader, useReadStories, useStoryHash, useActiveSection, habitById, storyById, Swell, TideChart, Footer,
} from './components.jsx'

const SECTIONS = ['work', 'stories', 'projects', 'research', 'contact']

export default function HomePage() {
  const [read, markRead] = useReadStories()
  const [open, setOpen] = useStoryHash()
  const [habit, setHabit] = useState(null)
  const [job, setJob] = useState(0)
  const active = useActiveSection(SECTIONS)

  // The page is drawn after load, so jump to #work, #stories and friends once they exist.
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (id && !id.startsWith('story-')) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
  }, [])

  const shown = useMemo(() => (habit ? stories.filter((s) => s.habits.includes(habit)) : stories), [habit])
  // The reader steps through the stories the visitor is looking at.
  const order = (open && shown.some((s) => s.id === open) ? shown : stories).map((s) => s.id)
  const firstUnread = stories.find((s) => !read.has(s.id))?.id || stories[0].id

  return (
    <>
      <ScrollProgress />
      <a className="skip" href="#main">Skip to content</a>
      <Nav active={active} />

      <main id="main">
        <section id="top" className="hero wrap">
          <div className="hero-text">
            <p className="eyebrow">{hero.eyebrow}</p>
            <h1>{hero.title}</h1>
            <p className="lead">{hero.lead}</p>
            <p className="islands">{hero.islands}</p>
            <p className="meta">{hero.meta}</p>
            <div className="cta">
              <button type="button" className="btn primary" onClick={() => setOpen(firstUnread)}>
                {read.size ? 'Keep reading the stories' : 'Start with a story'}
              </button>
              <a className="btn" href={links.email}>Email me</a>
              <a className="btn" href={links.linkedin} target="_blank" rel="noopener">LinkedIn</a>
              <a className="btn" href={links.github} target="_blank" rel="noopener">GitHub</a>
            </div>
          </div>
          <img className="portrait" src={portrait} width="1200" height="800"
            alt="Portrait of Wei Cheng Chao smiling, in a white shirt and red tie" />
        </section>

        <Swell className="hero-swell" />

        <Reveal as="section" className="wrap section-tight" aria-labelledby="quick-h">
          <h2 id="quick-h" className="kicker">The 30-second version</h2>
          <div className="quick">
            {quickFacts.map((f) => (
              <div className="quick-item" key={f.label}>
                <span className="quick-label">{f.label}</span>
                <p>{f.text}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal as="section" className="wrap section-tight" aria-labelledby="results-h">
          <h2 id="results-h" className="kicker">Waves I’ve ridden: results, and the story behind each one</h2>
          <div className="metrics">
            {metrics.map((m) => (
              <MetricTile key={m.story} m={m} onOpen={setOpen} />
            ))}
          </div>
        </Reveal>

        <Reveal as="section" id="work" className="wrap section">
          <h2>Experience</h2>
          <div className="jobs">
            <div className="job-tabs" role="tablist" aria-label="Roles">
              {jobs.map((j, i) => (
                <button key={j.role} type="button" role="tab" id={`job-tab-${i}`} aria-selected={job === i}
                  aria-controls="job-panel" className={`job-tab ${job === i ? 'on' : ''}`} onClick={() => setJob(i)}>
                  <span className="job-tab-org">{j.org}</span>
                  <span className="job-tab-when">{j.when}</span>
                </button>
              ))}
            </div>
            <div className="job-panel" role="tabpanel" id="job-panel" aria-labelledby={`job-tab-${job}`} key={job}>
              <h3>{jobs[job].role} <span className="at">· {jobs[job].org}</span></h3>
              <p className="when">{[jobs[job].when, jobs[job].where].filter(Boolean).join(' · ')}</p>
              <ul className="bullets">
                {jobs[job].bullets.map((b) => (
                  <li key={b.text}>
                    {b.text}
                    {b.story && (
                      <button type="button" className="link-btn" onClick={() => setOpen(b.story)}>
                        How this happened →
                      </button>
                    )}
                  </li>
                ))}
              </ul>
              {jobs[job].tools && (
                <div className="chips">
                  {jobs[job].tools.map((t) => <span className="chip" key={t}>{t}</span>)}
                </div>
              )}
            </div>
          </div>
        </Reveal>

        <Reveal as="section" id="stories" className="wrap section" aria-label="Stories from production">
          <div className="wave-banner" style={{ backgroundImage: `url(${wave})` }}>
            <div className="wave-banner-text">
              <p className="wave-kicker">Stories from production</p>
              <p className="wave-title">How I work through hard problems</p>
              <p className="wave-sub">
                My resume only has room for results. These are the stories behind them, including the times I got it wrong.
              </p>
              <button type="button" className="btn wave-btn" onClick={() => setOpen(firstUnread)}>
                {read.size ? 'Keep reading' : 'Start with a story'} →
              </button>
            </div>
          </div>
        </Reveal>

        <Reveal as="section" className="wrap section-tight" aria-labelledby="habits-h">
          <p className="kicker">The habits that keep showing up</p>
          <h2 id="habits-h">Reading the water</h2>
          <p className="section-lead">
            Each story shows what I checked, why I chose each step, and the times I got it wrong. Pick a habit to
            see the stories where it mattered.
          </p>
          <HabitPicker value={habit} onChange={setHabit} counts={habitCounts} />
          <ReadMeter read={read} />
          <div className="story-grid">
            {shown.map((s) => (
              <StoryCard key={s.id} s={s} read={read.has(s.id)} onOpen={setOpen} />
            ))}
          </div>
          <p className="more">
            {habit && <>Showing {shown.length} stories about “{habitById[habit].name}”. </>}
            Prefer one long page? <a href="stories.html">Read all {stories.length} stories in a row →</a>
          </p>
        </Reveal>

        <Reveal as="section" id="projects" className="wrap section">
          <h2>Projects</h2>
          <div className="project-grid">
            {projects.map((p) => {
              const inner = (
                <>
                  {p.featured && <span className="project-badge">Featured project</span>}
                  <span className="project-title">{p.title}</span>
                  <span className="project-text">{p.text}</span>
                  <span className="chips">{p.tags.map((t) => <span className="chip" key={t}>{t}</span>)}</span>
                  <span className="project-go">{p.story ? 'Read the story →' : p.href.includes('github.io') ? 'See it live →' : 'View the code on GitHub →'}</span>
                </>
              )
              return p.story ? (
                <button key={p.title} type="button" className="project" onClick={() => setOpen(p.story)}>{inner}</button>
              ) : (
                <a key={p.title} className={p.featured ? 'project project-featured' : 'project'} href={p.href} target="_blank" rel="noopener">{inner}</a>
              )
            })}
          </div>
        </Reveal>

        <Reveal as="section" id="research" className="wrap section two-col">
          <div>
            <h2>Research &amp; publication</h2>
            <p>
              {publication.authorsBefore}<b>{publication.me}</b>{publication.authorsAfter} “{publication.title}”{' '}
              <i>{publication.venue}</i>, {publication.detail}{' '}
              <a href={publication.href} target="_blank" rel="noopener">Read the paper</a>
            </p>
            <p>{publication.talk}</p>
          </div>
          <div>
            <h2>Education</h2>
            {education.map((e) => (
              <p key={e.degree}>
                <b>{e.degree}</b>, {e.school}
                <br />
                <span className="muted">{e.detail}</span>
              </p>
            ))}
          </div>
        </Reveal>

        <Reveal as="section" className="wrap section">
          <h2>Tools I use</h2>
          <div className="tools">
            {tools.map((g) => (
              <div key={g.group}>
                <h3>{g.group}</h3>
                <div className="chips">{g.items.map((t) => <span className="chip" key={t}>{t}</span>)}</div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal as="section" className="wrap section" aria-labelledby="tide-h">
          <p className="kicker">Activity</p>
          <h2 id="tide-h">Tide chart</h2>
          <p className="section-lead">
            My GitHub contributions for the last year, drawn as an ocean. Each column is a week; a swell rolls across
            them and a surfer rides the crest.
          </p>
          <TideChart />
        </Reveal>

        <Reveal as="section" id="contact" className="wrap section contact">
          <h2>{closing.title}</h2>
          <p>{closing.text}</p>
          <div className="cta">
            <a className="btn primary" href={links.email}>{links.emailText}</a>
            <a className="btn" href={links.linkedin} target="_blank" rel="noopener">LinkedIn</a>
            <a className="btn" href={links.github} target="_blank" rel="noopener">GitHub</a>
          </div>
        </Reveal>
      </main>

      <Footer />

      {open && storyById[open] && (
        <StoryReader id={open} order={order} read={read} markRead={markRead}
          onGo={setOpen} onClose={() => setOpen(null)} />
      )}
    </>
  )
}
