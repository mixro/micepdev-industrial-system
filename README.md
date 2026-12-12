# MicepDev — Industrial Systems & Engineering Learning

The public website for MicepDev's digital twin platform. It explains the problem engineering students and industry face, what MicepDev builds, and links visitors to each live prototype.

Built with **React + Vite**, deployed on **Netlify**.

## Run locally

Needs Node.js 20.19 or newer.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # serve the build locally
```

## Project layout

```
index.html                 page shell, meta tags, fonts
netlify.toml               Netlify build, redirects and headers
public/                    logo, icons, social image, prototype screenshots
src/main.jsx               entry
src/App.jsx                page sections in order
src/components/            Header, Hero, Problem, Solution, Prototypes, ...
src/data/prototypes.js     the prototype list (titles, images, links)
src/data/site.js           contact details
src/data/landDots.json     dotted world map for the hero globe
scripts/                   generate-land-dots.mjs rebuilds landDots.json
src/styles.css             all styles
```

## Adding or updating a prototype link

Open `src/data/prototypes.js` and set the prototype's `url`:

```js
url: 'https://sgr-digital-twin.micepdev.com/',
```

An empty `url` shows "Link coming soon" on the card. A new prototype is one more object in the list, with its screenshot in `public/images/prototypes/`.

## Deploying on Netlify

1. In Netlify, choose **Add new site → Import an existing project** and pick this GitHub repository.
2. Netlify reads `netlify.toml`: build command `npm run build`, publish directory `dist`, Node 22. No other settings are needed.
3. Every push to `main` redeploys the site. To use your own domain, add it under **Domain management**.
