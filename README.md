# DOJO — The Interactive Learning Lab (v2.0.0)

**Discipline Meets Code. Learn. Build. Evolve.**

![DOJO — The Interactive Learning Lab Preview](docs/preview-home.png)

An installable, local-first interactive computer science learning application created by **Soma Roy**, BCA student at Brainware University, uniting the structured habits of karate practice with hands-on BCA laboratory programming across **5 academic subjects** and **47 interactive assignments**.

- **Creator:** Soma Roy — BCA student at Brainware University · International Karate Medalist · State Champion · 1st Dan Black Belt · District Karate Judge
- **Tech Stack:** React 19 · TypeScript · Vite 8 (Rolldown) · Tailwind CSS v4 · Motion · `sql.js` WebAssembly · jQuery 4.1.0 · Bootstrap 5.3.9 · Offline PWA
- **Links:** [GitHub](https://github.com/somaroyy97-spec) · [LinkedIn](https://www.linkedin.com/in/soma-roy009/)

---

## Interface Previews

| Subject Laboratories (5 Tracks · 47 Labs) | Local SQLite WASM Workspace (`BCA27103`) |
| :---: | :---: |
| ![Subject Laboratories](docs/preview-labs.png) | ![DBMS SQLite Workspace](docs/preview-dbms-workspace.png) |

| The DOJO Story (5 Interactive Chapters) | Home Hero & Liquid Glass Navigation |
| :---: | :---: |
| ![The DOJO Story](docs/preview-story.png) | ![Home Hero](docs/preview-home.png) |

---

## Features

- **5 Academic Subjects · 47 Interactive Practical Assignments:**
  - **Programming in C (`BCA19102` — 10 labs):** Foundations & Geometry, Applied Formulas & Conversions, Iteration & Number Theory, Sequences & Recursion (exact `BigInt` factorial `0..20` with boundary validation, Armstrong & prime checks, recursive GCD, etc.).
  - **Python (`BCA39106` — 8 labs):** Control Flow & Assignment (nested leap year `1900` vs `2000`), Payroll & Score Computations, Strings, Lists & Dictionaries.
  - **Data Structures & Algorithms (`BCA39105` — 8 labs):** Linear Array Manipulation, Searching & Sorting Algorithms with speed-controlled step-by-step playback, and Abstract Data Types (LIFO Book Stack & FIFO Railway Reservation Queue with waitlist promotion).
  - **Database Management Systems (`BCA27103` — 6 labs):** Real editable SQLite execution running locally in a terminable Web Worker powered by `sql.js` WebAssembly (`STUD_MEMBER` & `DEPARTMENT`, including Dept 2 `Electrical` in `Barasat`, with 4-second timeout protection and seed DB reset).
  - **Web Development (`WEB-DEV` — 15 labs · JavaScript · jQuery · Bootstrap):** Organized into 4 chapters — JavaScript DOM (6), jQuery (3), Vanilla JavaScript (3), and Bootstrap (3). Every assignment runs editable HTML, CSS, JavaScript, locally bundled **jQuery 4.1.0**, and **Bootstrap 5.3.9** inside a strict CSP-protected sandboxed iframe (`sandbox="allow-scripts allow-forms"`, without `allow-same-origin`) with live console capture, Desktop/Tablet/Mobile preview modes, fullscreen preview, reset, copy, and `.html` export.
- **Persistent Global Navigation (`AppShell`):**
  - **Desktop Liquid Glass Capsule Navigation:** Translucent floating capsule (`Home`, `Labs`, `Story`, `Progress`, Global Search `Ctrl+K`, Install trigger, animated Hamburger menu toggle) with vermilion active-route indicator.
  - **Mobile Navigation:** Compact mobile header (DOJO logo, search, menu) + floating 5-destination Liquid Glass bottom capsule (`Home`, `Labs`, `Story`, `Progress`, `Menu`) with `viewport-fit=cover` safe-area inset support and mobile keyboard awareness.
  - **Animated Glass Hamburger Menu:** `Explore` (`Home`, `The Story`, `My Progress`, `Favorites`, `Recently Opened`), `Practice Labs` (all 5 subjects with live completion counts), `Application` (`Search`, `Install`, `Settings`, `Replay Introduction`, offline readiness), and `Information` (`Creator`, `Academic References`, `About DOJO`).
  - **Global Search (`Ctrl+K` / `Cmd+K`):** Instant filtering across all 5 subjects and 47 assignments by title, code, topic tags, or library (`jQuery`, `Bootstrap`, `SQL`, etc.).
- **Branded Opening Sequence (`BrandSplash`):** Inline Sumi-e SVG Enso, vermilion sun, mountains, karate practitioner silhouette, and code chevrons; skippable, bypassed on deep links / `?autostart=1`, and replayable from Settings or the Hamburger menu.
- **5-Chapter Interactive Story (`#/story`):** Discipline, Repetition, Precision, Structure, and The Creator — custom inline SVG scenes, keyboard navigation, pause-motion toggle, skip, and replay.
- **Local-First Progress & Privacy:** Zero backend, zero external APIs, zero sign-up, zero tracking. Progress, favorites, recent history, and motion preferences (`System` / `Full` / `Reduced`) persist locally in `localStorage` with an in-memory fallback.
- **Installable Offline-First PWA:** Auto-generated production service worker (`dist/sw.js`), Web App Manifest (`manifest.webmanifest`), PNG + maskable + Apple Touch icons, offline indicator banner, and one-click update prompt.

---

## Architecture

- **Frontend Stack:** React 19, strict TypeScript (`"strict": true`), Vite 8 (Rolldown bundler), Tailwind CSS v4, Motion (`motion/react`), Lucide icons, Latin-subset `@fontsource` local fonts (`Instrument Serif`, `Plus Jakarta Sans`, `JetBrains Mono`), `sql.js` WebAssembly, `jquery` 4.1.0, and `bootstrap` 5.3.9.
- **App Shell & Routing:** Persistent `AppShell` mounted outside hash-routed views (`#/`, `#/labs`, `#/story`, `#/subject/:subjectId`, `#/subject/:subjectId/:programId`, `#/progress`, `#/progress/favorites`, `#/settings`, `#/info/:page`).
- **Code Splitting & Lazy Loading:**
  - Secondary routes (`StoryExperience`, `LabsOverviewView`, `ChapterLibraryView`, `ExperimentWorkspace`, `ProgressDashboard`, `SettingsPanel`, `InfoPages`) load via `React.lazy` + `Suspense`.
  - Rolldown vendor/data chunking separates `vendor-react`, `vendor-motion`, `labs-catalog`, and lazy `webVendorBundles` + `sqlWorker` + `sql-wasm-browser.wasm`.
- **Execution Isolation:**
  - **DBMS SQLite:** `src/labs/sqlWorker.ts` imports `sql-wasm-browser.wasm?url` for local bundling; `src/labs/sqlRunner.ts` enforces a 4-second termination timeout on runaway queries.
  - **Web Development:** `src/components/WebPlayground.tsx` builds a self-contained `srcdoc` document with strict Content-Security-Policy (`default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; font-src data:; connect-src 'none';`), locally bundled jQuery/Bootstrap via the `virtual:dojo-web-vendors` Vite plugin, and validated `postMessage` console forwarding.
- **Production Service Worker (`vite.config.ts`):** Custom Vite build plugin (`dojo-production-sw`) emits `dist/sw.js` precaching all 47 production assets (HTML, JS/CSS chunks, Latin fonts, icons, manifest, vendor bundles, SQLite worker & WASM binary). Registration runs in production builds only (never in Vite dev mode).

---

## Local Installation & Development

### Prerequisites

- **Node.js** `20+` (or `18.18+`) and **npm** `9+`

### Commands

```bash
# 1. Install dependencies
npm install

# 2. Start local development server (http://localhost:3000)
npm run dev

# 3. Run strict TypeScript type-checking
npm run lint

# 4. Run unit test suite (13 tests covering all 5 subjects & real SQLite execution)
npm test

# 5. Build production bundle + service worker into dist/
npm run build

# 6. Preview the production build locally (serves dist/ + sw.js)
npm run preview
```

---

## GitHub & Vercel Deployment

DOJO is a zero-backend static Vite SPA + PWA and requires **no environment variables, no database, and no server runtime**.

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "Prepare DOJO 2.0 production build for deployment"
git branch -M main
git remote add origin https://github.com/somaroyy97-spec/dojo-interactive-learning-lab.git
git push -u origin main
```

### 2. Deploy to Vercel

1. Sign in to [Vercel](https://vercel.com) and choose **Add New → Project**.
2. Import your GitHub repository.
3. Vercel automatically detects the included `vercel.json` configuration:
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Headers:** `Cache-Control: public, max-age=0, must-revalidate` and `Service-Worker-Allowed: /` on `/sw.js`; `application/manifest+json` on `/manifest.webmanifest`; `immutable` long-term caching on `/assets/*`; `X-Content-Type-Options: nosniff` and `Referrer-Policy: strict-origin-when-cross-origin`.
   - **Rewrites:** SPA fallback to `/index.html` while excluding `/assets/*`, `/icons/*`, `/sw.js`, `/manifest.webmanifest`, and `/og-preview.png`.
4. Click **Deploy**. Vercel serves the site over HTTPS automatically, enabling browser PWA installation (`beforeinstallprompt`) and offline Service Worker activation on first visit.

---

## Verified Audit, Test & Performance Results

All checks below were executed directly against this codebase:

- **TypeScript Strict Check (`npm run lint` / `tsc --noEmit`):** Passed with **0 errors**.
- **Unit Test Suite (`npm test` / `tsx --test src/labs/labs.test.ts`):** **13 / 13 passed** covering:
  - 5-subject / 47-assignment registry counts and metadata integrity
  - All 15 Web Development preloaded HTML/CSS/JS bundles, CSP sandbox directives, and console bridge validation
  - C, Python, and DSA deterministic engines (including `BigInt` factorial bounds, nested leap years, Book Stack, and Railway Queue)
  - Real `sql.js` WebAssembly execution of all 6 DBMS SQL exercises
  - `localStorage` persistence, chapter-to-program mapping (47/47), settings/motion resolution, and `searchCatalog`
- **Production Build (`npm run build` — Vite 8.4.2 / Rolldown):** Passed in **751 ms** with **0 warnings** (`0` oversized-chunk warnings):
  - Entry shell (`index-*.js`): `115.00 kB` raw / **`29.76 kB` gzip**
  - React vendor (`vendor-react-*.js`): `218.21 kB` raw / **`68.14 kB` gzip**
  - Motion vendor (`vendor-motion-*.js`): `133.04 kB` raw / **`43.61 kB` gzip**
  - Labs catalog (`labs-catalog-*.js`): `208.92 kB` raw / **`52.95 kB` gzip**
  - Global stylesheet (`index-*.css`): `54.75 kB` raw / **`10.85 kB` gzip**
  - Lazy `ExperimentWorkspace`: `74.62 kB` raw / **`15.52 kB` gzip**
  - Lazy `webVendorBundles` (local jQuery 4.1.0 + Bootstrap 5.3.9): `392.44 kB` raw / **`83.72 kB` gzip**
  - Lazy SQLite Worker + WASM: `sqlWorker` (`59.73 kB`) + `sql-wasm-browser.wasm` (`688.28 kB` / `340.69 kB` gzip)
  - Auto-generated `dist/sw.js`: **47 precached URLs**
- **End-to-End Headless Chromium Verification (Playwright):**
  - **All 47 practical assignments executed:** 10/10 C, 8/8 Python, 8/8 DSA, 6/6 DBMS SQLite WASM (`Run SQL` + `Reset Seed DB`), and 15/15 Web Development playgrounds (actual **jQuery 4.1.0** verified via console output, actual **Bootstrap 5** bundled & rendered, strict `sandbox="allow-scripts allow-forms"` without `allow-same-origin`, responsive viewport toggles, fullscreen, and reset).
  - **Navigation & Core Flows:** BrandSplash & skip/replay, desktop & mobile Liquid Glass navigation, Hamburger menu, Global Search (`Ctrl+K`), Favorites persistence across reload, Progress tracking, all 5 Story chapters, Settings, Info pages, and browser Back/Forward across `320px`, `375px`, `768px`, `1024px`, and `1440px` viewports (`0px` horizontal overflow, `0` unlabeled buttons, `0` missing image `alt` attributes, `0` console/page errors).
  - **Production Service Worker & True Offline Test (`http://localhost:4173` serving `dist/`):**
    - Chromium Performance API (`1440×900`): `DOMContentLoaded` **`46 ms`**, `load` **`49 ms`**, `First Contentful Paint (FCP)` **`104 ms`**, `690` DOM nodes, `0px` horizontal overflow.
    - Service Worker registered & activated (`dojo-lab-*`), controlling the client with all **47 assets** cached (including `.wasm`, `manifest.webmanifest`, and `webVendorBundles`), and all 5 manifest/Apple icons returning HTTP `200`.
    - With browser network disconnected (`setOffline(true)`): full Home reload succeeded with offline banner, DBMS SQLite WASM `INNER JOIN` returned `Electrical` / `Barasat`, Web Dev jQuery `4.1.0` playground executed cleanly, and Bootstrap 5 dashboard rendered in the sandboxed iframe with **0 console/page errors**.

---

## Known Limitations

- **Simulation vs. Native Compilers:** C, Python, and DSA workspaces execute deterministic TypeScript simulations paired with complete reference C/Python source code; DOJO intentionally does not ship a native C/Python compiler or server backend.
- **Sandboxed Web Preview Scope:** Web Development playgrounds execute real HTML, CSS, JavaScript, jQuery 4.1.0, and Bootstrap 5 inside an opaque-origin sandboxed iframe (`sandbox="allow-scripts allow-forms"`) with strict CSP blocking external network calls (so external CDN scripts/images referenced by user edits are blocked by design for security and offline reliability).
- **Local-Only Persistence:** User progress, favorites, recent history, and preferences are stored per-browser in `localStorage` and do not sync across devices.
- **Lighthouse Audit Pending Live HTTPS Deploy:** The `lighthouse` CLI was not installed in the audit build container, so no Lighthouse score is claimed here; run Lighthouse (Performance, Accessibility, Best Practices, SEO) in Chrome DevTools or PageSpeed Insights against the deployed Vercel HTTPS URL after deployment.
