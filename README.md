# Obsidian Athletics: demonstration website

Frontend-only Vite + React demo for a premium gym. No backend, database, authentication or payments. All content (prices, coaches, testimonials, results, statistics) is demonstration material.

## Run locally (VS Code)
Requires Node.js 18+ (20 recommended).
```
npm install
npm run dev        # http://localhost:5173
npm run build      # outputs dist/
npm run preview    # serves the production build
```

## Status of this package (please read)
- This project was generated in an environment with **no network access**. `npm install` and `npm run build` were **not run or verified**, and there is **no package-lock.json** (it is created by your first `npm install`; commit it).
- The code was not executed in a browser. Expect to fix small issues on first run.
- **No photographs are included.** The site shows labelled placeholders until you add images. See "Assets" below.
- **No 3D model or texture files are used.** The gym is built procedurally from primitives in `src/components/3d/GymScene.jsx`.

## Pages and routes
`/` Home (3D fly-through) · `/about` · `/programs` · `/facilities` · `/coaches` · `/membership` · `/results` · `/schedule` · `/contact` (`?programme=` preselects the programme). Unknown URLs redirect to `/`.

## Structure
```
src/
  App.jsx, main.jsx, hooks.js
  data/gymConfig.js        <- edit this to rebrand (name, colours, prices, coaches, images, schedule)
  components/3d/           GymScene.jsx (R3F fly-through), PlateSculpture.jsx (membership page)
  components/layout/       Layout, Nav, Footer, Loader
  components/ui/           Photo, Reveal, Counter, Btn (magnetic), Section
  pages/                   nine pages
  styles/global.css
public/assets/             images go here (+ assets-manifest.json)
assets-manifest.json       list of required images with filenames and subjects
vercel.json                SPA rewrite for Vercel
```

## How the 3D works
`Home.jsx` uses GSAP ScrollTrigger (scrub) to animate `rig.t` from 0 to 1 over a tall scroll section. The React Three Fiber camera rig in `GymScene.jsx` reads `rig.t` every frame and moves the camera along five waypoints (entrance, corridor, strength floor, performance zone, arrival). Scrolling is never locked, and there is a Skip intro button. On phones the scene uses fewer objects and particles, a lower pixel ratio and a shorter scroll section. With `prefers-reduced-motion` the camera follows scroll without smoothing or mouse sway. If WebGL is unavailable the hero image is shown instead.

## Assets
Open `assets-manifest.json`. Download real photographs from Unsplash or Pexels (not AI-generated), rename them as listed, and put them in `public/assets/`. To use different filenames, edit `images` in `src/data/gymConfig.js`. Check each photo's licence. Do not present stock photos as real members.

## Customising for another gym
Edit `src/data/gymConfig.js`: name, tagline, colours, contact, hours, plans, programmes, coaches, zones, schedule, images.

## Deploy to Vercel
1. Push this folder to its own Git repository (keep it separate from any other project).
2. In Vercel choose "Add New Project", import the repository. Framework preset: Vite. Build command `npm run build`, output directory `dist`.
3. `vercel.json` already rewrites all routes to `index.html`.
No environment variables are needed.

## Known limitations
Not built: equipment hotspots, 3D page transitions, text-mask animations, parallax photography. Programmes use alternating split layouts. Map is a placeholder. Fonts load from Google Fonts.
