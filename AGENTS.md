# AGENTS.md: wei_portfolio

Agent instructions (`CLAUDE.md` is a symlink to this file). Budget: 60 lines, checked in CI. Only what the code does not tell you.

Personal portfolio: React + Vite, two pages (`site/index.html`, `site/stories.html`, both listed in `site/vite.config.js`). The `Site` workflow builds `site/dist`, runs Playwright + axe and lychee, and deploys to GitHub Pages from `main`.

## Commands

```bash
cd site && npm ci
npm run dev                                   # local preview
npm run build && npm run test:e2e             # what CI runs (npx playwright install chromium once)
```

## Boundaries (stop and ask first)

- **Never invent or embellish facts about Wei**: roles, dates, numbers, project results, quotes. All visitor-facing text lives in `site/src/data.js` and `site/src/stories.json`; change wording only as asked, and link evidence for any number.
- That content and the photos are all rights reserved (README); don't copy them into other repos or tools.
- No new dependencies, frameworks, analytics or third-party embeds. The only external resource is Google Fonts (Newsreader, Inter) in both HTML files; keep the two in sync.

## Gotchas

- A new page must be added to `rollupOptions.input` in `vite.config.js` *and* to `e2e/smoke.spec.js`, or it won't be built or tested.
- Colours come only from the `--espresso/--mocha/--sand/--cream` variables and their `color-mix` roles at the top of `styles.css`. Text needs ≥ 4.5:1 contrast in light and dark mode; axe fails the build otherwise.
- Dark mode is `:root[data-theme="dark"]`, not a media query: the inline script in both HTML heads picks the saved choice or the system setting before paint, and the nav toggle changes it. Keep the two scripts identical.
- Animations must respect `prefers-reduced-motion` (styles.css has the block) and be finite: the smoke test waits for finite animations to end before running axe.
- `base: './'` keeps asset URLs relative for the Pages subpath; don't use absolute `/` paths.

## How to work

- Write the least code that does it; match the existing components and styles. Comments explain why.
- Commit and push only when asked; changes reach `main` (protected, CI `build`) through a PR with the template: verification receipts (include a screenshot for visual changes), what was NOT checked, AI assistance.
- Report the exact commands and output; "not run" when not run.
