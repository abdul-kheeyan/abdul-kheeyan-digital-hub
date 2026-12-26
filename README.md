# Abdul Kheeyan — Digital Space

A responsive editorial link-in-bio site that opens in light mode by default, with a coordinated dark theme and compact mobile navigation, built with React, Vite, Tailwind CSS, Framer Motion, and GSAP. The hero adapts Automate Flows w/ Troy's MIT-licensed Liquid Intelligence Hero from 21st.dev; its interactive sculpture uses WebGL2 and media hosted at `automateflows-liquid-media.vercel.app`. The footer features a GSAP crowd canvas adapted from Skiper UI with OpenPeeps artwork; attribution is retained in the source and project documentation.

## Run locally

```sh
npm install
npm run dev
```

Create a production build with `npm run build`, or preview it locally with `npm run preview`.

## Update destinations

Edit the URLs, labels, and descriptions in [`src/config/links.js`](src/config/links.js); Techslot is identified there as the freelancing agency. The About dialog bio is configured in [`src/App.jsx`](src/App.jsx). All destination cards, including GitHub, are configured with their active URLs.

The hero's video/poster assets and footer crowd illustration are served externally, so they need an internet connection. The sculpture's adaptive playback selects a compact encode when the connection or reduced-data preference calls for it.

## Deploy to Vercel

Import this repository into Vercel and use the Vite defaults:

- Build command: `npm run build`
- Output directory: `dist`

No environment variables are required.
