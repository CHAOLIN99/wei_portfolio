# Wei Cheng Chao · Portfolio

Personal portfolio site, served with GitHub Pages at https://chaolin99.github.io/wei_portfolio/.

![Home page](docs/screenshot.jpg)

Built with React and Vite. The source is in `site/`. The `Site` workflow builds it, tests both pages
(no console errors, no serious accessibility issues in light and dark mode, no broken links) and
deploys `site/dist` to GitHub Pages on every push to `main`.

## Edit

- Words: `site/src/data.js` (home page) and `site/src/stories.json` (the stories).
- Layout and behavior: `site/src/*.jsx`. Styles: `site/src/styles.css`.

## Build and publish

```bash
cd site
npm install
npm run dev     # local preview
npm run build   # writes site/dist
npm run test:e2e  # Playwright smoke + axe checks against the build (npx playwright install chromium once)
```

Commit only the source; CI builds and publishes it.

## License

The site's code is [MIT](LICENSE). The written content (`site/src/data.js`, `site/src/stories.json`) and any photos are © Wei Cheng Chao, all rights reserved.
