# Sanjai B: Portfolio

React + Vite + Tailwind CSS, prerendered to static HTML.

```bash
npm install
npm run dev       # local development
npm run build     # production build in dist/
npm run preview   # serve the build
```

- **Edit content:** `src/data/content.js` holds experience, projects, skills and awards.
  A few longer sentences live directly in `src/sections/Hero.jsx`, `About.jsx` and `Contact.jsx`,
  and the page metadata in `index.html`.
- **Deploy:** publish `dist/` to Vercel, Netlify or any static host (build command `npm run build`).
- **Social previews:** set `SITE_URL=https://your-domain` at build time so the canonical and
  Open Graph image URLs are absolute. The preview image is `public/og.png`.
