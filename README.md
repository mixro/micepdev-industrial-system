# MicepDev — Industrial Systems & Engineering Learning

The public website for MicepDev's digital twin platform. It explains the problem engineering students and industry face, what MicepDev builds, and links visitors to each live prototype.

## Stack

Plain HTML, CSS and a little JavaScript. No build step: open `index.html` in a browser, or serve the folder with any static host (Vercel, Netlify, GitHub Pages, cPanel).

```
index.html             the homepage
assets/css/styles.css  all styles
assets/js/main.js      mobile menu and prototype filters
assets/img/            favicon, logo and prototype screenshots
```

## Run locally

```bash
python3 -m http.server 8080
# then open http://localhost:8080
```

## Adding or updating a prototype link

Each prototype is one `<article class="proto">` in the `#prototypes` section of `index.html`.

- A live prototype is wrapped in `<a class="proto-link" href="https://…">`.
- A prototype whose link is not ready has `data-status="soon"` and no link.

To publish a link, replace the `<div class="proto-link">` with `<a class="proto-link" href="URL" target="_blank" rel="noopener">`, close it with `</a>`, remove `data-status="soon"`, and change "Link coming soon" to "Open prototype".
