# Abdul Kheeyan — Digital Space

A responsive personal link-in-bio website that brings Abdul's profile, work, social accounts, and Techslot freelancing agency together in one place. The experience opens in light mode, includes a coordinated dark theme, and is designed to work well on both mobile and desktop.

## Features

- Interactive hero with a WebGL2 liquid-typography effect and a video-driven sculpture
- Profile details, location, availability status, and a text-only About dialog
- Six destination cards for the portfolio, LinkedIn, GitHub, X, Techslot, and Techslot Resources
- Responsive hamburger navigation on compact screens
- Light and dark themes with a shared palette across the hero, profile, cards, and footer
- Animated footer crowd canvas with reduced-motion support and visibility-aware playback
- Motion-aware card reveals and hover effects
- External destination cards open in a new tab

## Tech stack

- React 19 and JavaScript (ES modules)
- Vite 8
- Tailwind CSS 4
- Framer Motion
- GSAP
- Lucide React
- WebGL2 and the Canvas 2D API for the visual effects

The hero's liquid lettering is rendered with WebGL2 and its sculpture uses hosted video assets. This implementation does not use React Three Fiber or Three.js.

## Getting started

Install a current Node.js release compatible with Vite 8, then run these commands from the project root:

```sh
npm install
npm run dev
```

Vite prints the local development URL in the terminal.

### Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run lint` | Run ESLint across the project |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |

To preview a production build:

```sh
npm run build
npm run preview
```

## Project structure

```text
src/
├── App.jsx
├── App.css
├── index.css
├── main.jsx
├── components/
│   ├── CrowdCanvas.jsx
│   ├── LinkCard.jsx
│   ├── Profile.jsx
│   └── ui/
│       └── liquid-intelligence-hero.jsx
└── config/
    └── links.js
```

## Updating the site

### Destination links

Edit `src/config/links.js` to change a destination's title, description, label, icon, or URL. Each item in the `links` array supplies a Lucide icon and a complete `https://` URL. Optional `className` values can apply a special card treatment.

Cards with a configured URL are active and open in a new tab. Keep the URL empty only when a destination is intentionally unavailable.

### Profile and About content

- Update the hero name, title, short introduction, and About dialog text in `src/App.jsx`.
- Update the profile description and profile details in `src/components/Profile.jsx`.
- The About dialog is intentionally limited to personal text; it does not include the hero's animation instructions or a media link.

### Theme and visual styling

The site starts in light mode. The initial palette is set in `src/App.jsx`; shared page, card, and footer colors are defined in `src/App.css` and global styles in `src/index.css`.

## Media, accessibility, and attribution

The hero loads video and poster assets from the media host configured in its component. The footer crowd sprite is hosted on 21st.dev. These visuals require an internet connection; the app itself does not require API keys or environment variables.

The hero adapts Automate Flows w/ Troy's MIT-licensed Liquid Intelligence Hero. The footer canvas adapts Skiper UI's Skiper 39 and uses OpenPeeps artwork. Attribution is retained in the component source and this documentation; the Skiper UI free-use terms require attribution.

The animation components respect `prefers-reduced-motion`. The footer animation also pauses while it is outside the viewport. External media may be unavailable when offline or when the hosting service is unreachable.

## Deploying to Vercel

Import the project into Vercel and use the Vite defaults:

- **Framework preset:** Vite
- **Build command:** `npm run build`
- **Output directory:** `dist`
- **Environment variables:** None required
