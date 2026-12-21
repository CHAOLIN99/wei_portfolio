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
  eyebrow: 'Full Stack Engineer · LLM agents & ML evaluation · M.S. CS at BYU, April 2027',
  title: "Aloha, I'm Wei.",
  lead: "I like finding the real cause of a problem, then fixing it carefully so the people who depend on the system aren't hurt.",
  meta: 'Based in Provo, UT · Open to relocation · Open to new-grad Software, Full Stack, ML and AI Engineer roles starting mid-2027',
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
    text: '242 merged pull requests across 8 codebases at Pattern in 2026.',
  },
  {
    label: 'How I work',
    text: 'Look at the data first, roll out in small steps, fix it where it lives, and say when I’m wrong.',
  },
  {
    label: 'What I want next',
    text: 'A full-time new-grad Software, Full Stack, ML or AI Engineer role starting mid-2027, on a team that cares about production.',
  },
]

// Headline results. Each one opens the story behind it.
export const metrics = [
  { from: 85, to: 0, unit: '%', label: 'of failed actions came from one bug, now zero', story: 'failures' },
  { from: 100, to: 17, unit: '%', label: 'size of our largest table after the fix, 83% smaller', story: 'table' },
  { from: 0, to: 100, unit: '%', label: 'of sign-in “service unavailable” errors fixed', story: 'three-bugs', countUp: true },
  { from: 0, to: 100, unit: '%', label: 'of deploys now really run the test gate', story: 'tests', countUp: true },
]

export const jobs = [
  {
    role: 'Full Stack Engineer Intern',
    org: 'Pattern',
    when: 'May – Dec 2026',
    where: 'Lehi, UT',
    bullets: [
      { text: 'Shipped full-stack features across a TypeScript/PostgreSQL API, a React/Next.js workflow builder, and LLM agent tools over MCP: 242 merged PRs across 8 codebases in 7 months.' },
      { text: 'Led my first cross-team project, a Slack summary for automated alerts. I asked each team what they needed before designing it, changed my design after review, and shipped it in small pieces each team could check.', story: 'slack' },
      { text: 'Built tools that let AI agents look into automated checks using the signed-in user’s own permissions, and made live actions wait for a person to approve them.' },
      { text: 'Found that about 85% of daily action failures came from one bug. My first PR only recorded each SQL error code and constraint, and with that I found a unique key missing a column. The failure went to 0 and stayed there.', story: 'failures' },
      { text: 'Cut our largest production PostgreSQL table by 83%. I mapped every read and write, found about 93% of rows were never read, hash-partitioned the rest, and did a live cutover behind a schema check.', story: 'table' },
      { text: 'Closed every data-isolation gap from a security review, one group of routes at a time. I fixed a staging break the same day and only removed the switch after production errors stayed flat.', story: 'security' },
      { text: 'Drove two cross-team production errors to zero: sign-in “service unavailable” errors, found by grouping gateway logs by response size, and rejected actions, fixed at the source in another team’s service.', story: 'three-bugs' },
      { text: 'Found a deploy test gate that had been quietly skipping while showing green, got it running on every deploy, and added a production check that caught broken pages from a skipped migration.', story: 'tests' },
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
    title: 'Face Studio',
    featured: true,
    text: 'Face recognition that runs entirely in your browser, so photos never leave your device. I distilled an IResNet-50 into a 24 MB IResNet-18 that scores 97.9% on LFW (teacher: 98.5%) and calibrated its threshold to 2 false accepts in 2,983 pairs. Trained on Slurm GPUs, shipped as INT8 ONNX in React, with 6 CI workflows.',
    tags: ['PyTorch', 'Knowledge distillation', 'ONNX', 'React', 'TypeScript'],
    href: 'https://chaolin99.github.io/face_reco/',
  },
  {
    title: 'Candle Compass',
    text: 'Stock odds for people new to investing, shown only if a model beats the base rate on unseen data. Mine didn’t (test AUC 0.47), so the site says so and shows the base rate instead. FastAPI and TypeScript, covering 500 US stocks and ETFs.',
    tags: ['Python', 'FastAPI', 'Calibration', 'TypeScript'],
    href: 'https://chaolin99.github.io/market-forecasting-lab/',
  },
  {
    title: 'Slack Digest Feature',
    text: 'A Slack summary for automated alerts, and my first project working with several teams. Each team needed something different, so I asked first, then built it in pieces they could each check.',
    tags: ['TypeScript', 'React', 'Python', 'Slack API'],
    story: 'slack',
  },
  {
    title: 'Cross-Cultural Norm-Violation Probe',
    text: 'A probe on GPT-2 embeddings that predicts a GPT model’s cross-cultural violation judgements. I found the original 0.84 accuracy was a template lookup; with demographics filled in it reaches 0.96, but does not carry over to unseen scenarios, and the README says why.',
    tags: ['Python', 'PyTorch', 'LLM evaluation'],
    href: 'https://github.com/CHAOLIN99/cross-cultural-norm-violation-probe#results-mlp-probe-on-gpt-2-embeddings',
  },
  {
    title: 'Lantern Floating Hawaiʻi',
    text: 'A sunset ocean with 200 floating paper lanterns, modeled on the Memorial Day ceremony at Ala Moana Beach. C++17 compiled to WebAssembly: Gerstner waves, particle fire and smoke, GPU ripples and HDR bloom, all built without image textures.',
    tags: ['C++17', 'OpenGL', 'GLSL', 'WebAssembly'],
    href: 'https://chaolin99.github.io/lantern-floating-hawaii',
  },
  {
    title: 'Chernoff Faces',
    text: 'A browser game about Chernoff faces, a 1973 way to draw each data point as a cartoon face. Spot the odd face, match a face to its data, then turn a spending CSV into a crowd of faces. Files never leave the browser.',
    tags: ['TypeScript', 'React', 'Data visualization'],
    href: 'https://chaolin99.github.io/chernoff-faces/',
  },
  {
    title: 'Why Hike?',
    text: 'A calm 2D hiking game for winding down before bed. Climb eight famous peaks, from Mount Fuji to Everest, on their real routes and at their real heights; nothing can make you fail. After 15 minutes the game dims, slows and guides you toward sleep.',
    tags: ['TypeScript', 'Phaser 3', 'Vite', 'Playwright'],
    href: 'https://chaolin99.github.io/why-hike-game/',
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
  { group: 'Core', items: ['TypeScript', 'PostgreSQL', 'Python', 'PyTorch', 'LLM agents over MCP'] },
  { group: 'Languages', items: ['Python', 'TypeScript/JavaScript', 'SQL', 'Swift', 'Kotlin'] },
  { group: 'AI & ML', items: ['LLM agents over MCP', 'LLM evaluation', 'Model evaluation & calibration', 'Computer vision', 'Knowledge distillation', 'ONNX', 'PyTorch', 'Prompt engineering'] },
  { group: 'Web & APIs', items: ['React', 'Next.js', 'FastAPI', 'Flask', 'REST/GraphQL APIs'] },
  { group: 'Cloud & infra', items: ['AWS', 'Docker', 'Terraform', 'PostgreSQL', 'CI/CD', 'Datadog', 'Slurm (multi-GPU training)', 'Git'] },
  { group: 'AI dev tools', items: ['Claude Code', 'Cursor'] },
]

export const closing = {
  title: "Let's talk",
  text: 'I do my best work on teams that care about production and give direct, honest reviews. Next I want to grow in large-scale system design, data modeling for very large tables, and LLM agents that work reliably. If that sounds like your team, I would love to talk.',
}

export const storiesIntro = [
  'Hi, I’m Wei. In 2026 I was a full stack engineer intern, working on a platform that watches data for many customers and runs automated actions when something goes wrong.',
  'I worked across the whole stack: the TypeScript and PostgreSQL API, the React and Next.js workflow builder, background workers, and the tools our LLM agents call over MCP. My resume only has room for the results. These are the stories behind them, including the times I got it wrong.',
]

export const howIWork =
  'I like to look at the data before I fix anything, roll things out in small steps I can check, and fix the problem where it really is, even if that’s in another team’s code. And when I’m wrong, I try to say so and change direction.'

export const storiesClosing =
  'I do my best work on teams that care about production and give direct, honest reviews. Next, I want to keep growing in system design at a larger scale, data modeling for very large tables, and building LLM agents that work reliably. If that sounds like your team, I would love to talk.'
