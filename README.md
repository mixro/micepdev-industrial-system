# MicepDev — Industrial Systems & Engineering Learning

The public website for MicepDev, the engineering technology company that builds digital twin platforms. It explains the problem engineering students and industry face, what MicepDev builds, and links visitors to each live prototype.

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
src/App.jsx                routes
src/routes.js              page list used by the menu and footer
src/pages/                 Home, The problem, What we build, Prototypes, Universities & industry
src/components/            Header, Hero, Globe, Problem, Solution, Prototypes, ...
src/data/prototypes.js     the prototype list (titles, images, links)
src/data/site.js           contact details, WhatsApp number and social links
src/data/landDots.json     dotted world map for the hero globe
scripts/                   generate-land-dots.mjs rebuilds landDots.json
src/styles.css             all styles
```

## Pages

| Path | Page |
|---|---|
| `/` | Home: hero with the animated globe, links to every page |
| `/the-problem` | The problem |
| `/what-we-build` | What we build, and how a twin is made |
| `/prototypes` | Prototype gallery |
| `/universities-and-industry` | Pilots for universities and industry |

`netlify.toml` sends every path to `index.html`, so each page works when opened or refreshed directly.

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

## Social previews

Link previews (WhatsApp, LinkedIn, Facebook, X) use the Open Graph and Twitter tags in `index.html` and the image `public/og-image.jpg` (1200×630).
Those apps need full URLs, so the tags use `VITE_SITE_URL` from `.env` (now `https://labs.micepdev.com`). If the site lives at another address, change it there (or set `VITE_SITE_URL` in Netlify's environment variables), and update `public/robots.txt` and `public/sitemap.xml` too.
WhatsApp caches previews, so a link shared before the change can keep its old preview for a while.
