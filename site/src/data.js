// Everything a visitor reads lives here or in stories.json, copied from the original site.
import storyData from './stories.json'

export const stories = storyData.stories
export const habits = storyData.habits

export const links = {
  email: 'mailto:weicheng9722@gmail.com',
  emailText: 'weicheng9722@gmail.com',
  linkedin: 'https://linkedin.com/in/wei-cheng-chao',
  github: 'https://github.com/CHAOLIN99',
}

export const hero = {
  eyebrow: 'Full Stack Engineer · M.S. Computer Science at BYU, April 2027',
  title: "Aloha, I'm Wei.",
  lead: "I like finding the real cause of a problem, then fixing it carefully so the people who depend on the system aren't hurt.",
  meta: 'Based in Provo, UT · Open to relocation · Looking for full-time new grad roles starting mid-2027',
  islands: 'I studied computer science at BYU–Hawaii in Laie, on O‘ahu, and I still carry the islands with me.',
}

// The 30-second version: what a recruiter or engineer should leave knowing.
export const quickFacts = [
  {
    label: 'What I build',
    text: 'Full-stack features on a TypeScript and PostgreSQL API, a React and Next.js workflow builder, and tools our LLM agents call over MCP.',
  },
  {
    label: 'What I shipped',
    text: '239 merged pull requests across 8 codebases at Pattern in 2026.',
  },
  {
    label: 'How I work',
    text: 'Look at the data first, roll out in small steps, fix it where it lives, and say when I’m wrong.',
  },
  {
    label: 'What I want next',
    text: 'A full-time new grad role starting mid-2027, on a team that cares about production.',
  },
]

// Headline results. Each one opens the story behind it.
export const metrics = [
  { from: 35259, to: 0, label: 'failed actions traced to one bug', story: 'failures' },
  { from: 47, to: 8.2, decimals: 1, unit: ' GB', label: 'live production table, 83% smaller', story: 'table' },
  { from: 1664, to: 0, label: 'sign-in 503 errors', story: 'three-bugs' },
  { from: 0, to: 54, label: 'releases found skipping the test gate', story: 'tests', countUp: true },
]

export const jobs = [
  {
    role: 'Full Stack Engineer Intern',
    org: 'Pattern',
    when: 'May – Dec 2026',
    where: 'Lehi, UT',
    bullets: [
      { text: 'Shipped full-stack features across a TypeScript/PostgreSQL API, a React/Next.js workflow builder, and LLM agent tools over MCP: 239 merged PRs across 8 codebases in 7 months.' },
      { text: 'Led my first cross-team project: a Slack digest feature for automated alerts. I worked with several teams to learn what each one needed, took review feedback that changed my design, and shipped the pieces so they fit together.', story: 'slack' },
      { text: 'Built analysis tools for AI agents that act with the signed-in user’s own permissions, and required human approval for any action with real side effects.' },
      { text: 'Traced 35,259 failed actions to one root cause by first shipping a PR that only recorded each SQL error code and constraint, then fixed the unique key behind them. The failure went to 0 and stayed there across 120,000+ actions.', story: 'failures' },
      { text: 'Cut a production PostgreSQL table 83% (47 GB → 8.2 GB) by mapping every read and write (93% of rows were never read), hash-partitioning into 16 partitions, and doing a live cutover behind a schema-drift guard.', story: 'table' },
      { text: 'Rolled out multi-tenant org-scope enforcement one route family at a time, fixed a staging break on 5 service-to-service routes the same day, and removed the kill switch only after prod errors stayed flat.', story: 'security' },
      { text: 'Drove two cross-team production errors to zero: ~1,664 sign-in 503s, found by grouping gateway logs by response size, and ~220 rejected actions a day, fixed at the source in another team’s service.', story: 'three-bugs' },
      { text: 'Found a deploy gate that had silently skipped 54 times (2–5 s runs vs ~85 s), and added a post-deploy prod check that caught 3 broken routes from a skipped migration.', story: 'tests' },
    ],
    tools: ['TypeScript', 'PostgreSQL', 'React', 'Next.js', 'AWS', 'MCP', 'Datadog', 'CI/CD'],
  },
  {
    role: 'Graduate Researcher',
    org: 'BYU Social Technology & Privacy Lab',
    when: 'Sep 2025 – Apr 2026',
    where: 'Provo, UT',
    bullets: [
      { text: 'Led cross-cultural LLM research across GPT models, using power distance and uncertainty avoidance as cultural dimensions. Prompt-engineering strategies raised cultural-appropriateness scores 25%.' },
      { text: 'Ran controlled experiments on prompt phrasing, model version and framing, found prompt-template bias was the main cause of inconsistent results, and rebuilt the evaluation harness.' },
    ],
  },
  {
    role: 'Semiconductor Test Engineer',
    org: 'Siliconware Precision Industries (SPIL)',
    when: 'May – Sep 2025',
    where: 'Taichung, Taiwan',
    bullets: [
      { text: 'Diagnosed wafer-test failures through handler wiring, pneumatic lines and probe alignment, and recalibrated probe needles that caused false non-contact signals.' },
      { text: 'Analyzed performance data across 429 equipment systems to improve maintenance for 24/7 production.' },
    ],
  },
  {
    role: 'Undergraduate Research Assistant',
    org: 'BYU & BYU–Hawaii',
    when: 'Jan 2024 – Apr 2025',
    bullets: [
      { text: 'Probed GPT-2 internals in Python to find transformer neurons that directly shape outputs, moving evaluation from impact scores to BLEU.' },
      { text: 'Built a gesture-recognizing robotic hand on Jetson TX2 with 3D-printed parts and servos, a PyTorch model and a gesture database.' },
      { text: 'Built Swift and Kotlin mobile health-sensing apps, and helped update a survey of radial visualization methods.' },
      { text: 'Teaching assistant for Python and discrete math (50+ students), and founding president of the BYU–Hawaii Computer Science Club.' },
    ],
  },
]

export const projects = [
  {
    title: 'Slack Digest Feature',
    text: 'A Slack summary feature for automated alerts. My first project working with several teams, where I learned what each one needed and shipped the pieces so they fit together.',
    tags: ['TypeScript', 'React', 'Python', 'Slack API'],
    story: 'slack',
  },
  {
    title: 'Lantern Floating Hawaiʻi',
    text: 'A sunset ocean with 200 floating paper lanterns, modeled on the Memorial Day ceremony at Ala Moana Beach. Gerstner waves, particle fire and smoke, GPU ripples and HDR bloom, all built without image textures.',
    tags: ['C++17', 'OpenGL', 'GLSL', 'Graphics'],
    href: 'https://github.com/CHAOLIN99/lantern-floating-hawaii',
  },
  {
    title: 'Stock Prediction Dashboard',
    text: 'Next-day price prediction for five tech stocks, comparing classical, time-series and deep-learning models, with an offline dashboard.',
    tags: ['Python', 'Time series', 'Deep learning'],
    href: 'https://github.com/CHAOLIN99/market-forecasting-lab',
  },
  {
    title: 'Cross-Cultural Communication Evaluation',
    text: 'A neural probe on GPT-2 embeddings that detects cross-cultural norm violations, reaching F1 0.85.',
    tags: ['Python', 'PyTorch', 'GPT-2'],
    href: 'https://github.com/CHAOLIN99/cross_cultural_communication_senario_evaluation',
  },
  {
    title: 'Face Studio',
    text: 'Local face counting and recognition with a Flask web UI and command-line tools.',
    tags: ['Python', 'Flask', 'Computer vision'],
    href: 'https://github.com/CHAOLIN99/face_reco',
  },
]

export const publication = {
  authorsBefore: 'C. Slade, Y. Sun, ',
  me: 'W.-C. Chao',
  authorsAfter: ', C.-C. Chen, R. Benzo, and P. Washington.',
  title: 'Current challenges and opportunities in active and passive data collection for mobile health sensing: a scoping review.',
  venue: 'JAMIA Open',
  detail: '8(4), 2025.',
  href: 'https://academic.oup.com/jamiaopen/article/8/4/ooaf025/8206323',
  talk: 'Oral presentation: competency-based learning in cybersecurity education (BYU Immerse program).',
}

export const education = [
  { degree: 'M.S. Computer Science', school: 'Brigham Young University', detail: 'Sep 2025 – Apr 2027 (expected) · $8,000 scholarship' },
  { degree: 'B.S. Computer Science', school: 'BYU–Hawaii (Laie, O‘ahu)', detail: 'Graduated Apr 2025 · Cum Laude · GPA 3.68' },
]

export const tools = [
  { group: 'Languages', items: ['Python', 'TypeScript/JavaScript', 'SQL', 'Swift', 'Kotlin'] },
  { group: 'AI & ML', items: ['LLM agents over MCP', 'LLM evaluation', 'Prompt engineering', 'PyTorch', 'Claude Code', 'Cursor'] },
  { group: 'Cloud & infra', items: ['AWS', 'Docker', 'Terraform', 'PostgreSQL', 'REST/GraphQL APIs', 'CI/CD', 'Datadog', 'Git'] },
]

export const closing = {
  title: "Let's talk",
  text: 'I do my best work on teams that care about production and give direct, honest reviews. Next I want to grow in large-scale system design, data modeling for very large tables, and LLM agents that work reliably. If that sounds like your team, I would love to talk.',
}

export const storiesIntro = [
  'Hi, I’m Wei. In 2026 I was a full stack engineer intern at an ecommerce company, on a platform that watches prices, stock and ads for many brands and runs automated actions when something goes wrong.',
  'I worked across the whole stack: the TypeScript and PostgreSQL API, the React and Next.js workflow builder, background workers on AWS, and the tools our LLM agents call over MCP. My resume only has room for the results. These are the stories behind them, including the times I got it wrong.',
]

export const howIWork =
  'I like to look at the data before I fix anything, roll things out in small steps I can check, and fix the problem where it really is, even if that’s in another team’s code. And when I’m wrong, I try to say so and change direction.'

export const storiesClosing =
  'I do my best work on teams that care about production and give direct, honest reviews. Next, I want to keep growing in system design at a larger scale, data modeling for very large tables, and building LLM agents that work reliably. If that sounds like your team, I would love to talk.'
