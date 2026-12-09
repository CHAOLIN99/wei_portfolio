# Wei Cheng Chao · Portfolio

Personal portfolio site, served with GitHub Pages at https://chaolin99.github.io/wei_portfolio/.

Built with React and Vite. The source is in `site/`; the build is written to the repo root
(`index.html`, `stories.html` and `build/`), which GitHub Pages serves as-is.

## Edit

- Words: `site/src/data.js` (home page) and `site/src/stories.json` (the stories).
- Layout and behavior: `site/src/*.jsx`. Styles: `site/src/styles.css`.

## Build and publish

```bash
cd site
npm install
npm run dev     # local preview
npm run build   # writes index.html, stories.html and build/ to the repo root
```

Then commit the source and the build output together and push to `main`.

## License

The site's code is [MIT](LICENSE). The written content (`site/src/data.js`, `site/src/stories.json`) and any photos are © Wei Cheng Chao, all rights reserved.
