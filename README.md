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


## Explore the labs

| Subject | Labs | What you can do |
| --- | ---: | --- |
| Programming in C (`BCA19102`) | 10 | Practice formulas, conversions, loops, number theory, recursion, and factorials with validated inputs. |
| Python (`BCA39106`) | 8 | Explore control flow, payroll and score calculations, strings, lists, and dictionaries. |
| Data Structures & Algorithms (`BCA39105`) | 8 | Step through sorting and searching, manipulate arrays, and work with a book stack and railway reservation queue. |
| Database Management Systems (`BCA27103`) | 6 | Write and run real SQLite queries, inspect results, and reset the sample database. |
| Web Development (`WEB-DEV`) | 15 | Edit and run HTML, CSS, and JavaScript, including jQuery and Bootstrap exercises. Inspect console output, switch preview sizes, and export your work as HTML. |
| **Total** | **47** | |

C, Python, and DSA labs use deterministic TypeScript simulations with reference C or Python source where applicable. The DBMS and Web Development labs execute SQLite queries and web code directly in the browser.

## Features

- **Search across all labs** by title, topic, subject code, or library. Open search with `Ctrl+K` or `Cmd+K`.
- **Track your practice** with completion history, favorites, and recently opened labs. Data stays in the current browser, with no account required.
- **Install and use offline** after the production service worker finishes caching the app. SQLite and the bundled web libraries are available offline.
- **Explore the five-chapter story** with keyboard navigation and motion controls. The opening sequence is skippable and can be replayed from Settings.
- **Use DOJO on desktop or mobile** with responsive navigation and desktop, tablet, and mobile preview sizes in the web playground.

## Run locally

Use **Node.js 22.12 or newer on the 22.x release line**, and npm.

```bash
git clone https://github.com/somaroyy97-spec/dojo-interactive-learning-lab.git
cd dojo-interactive-learning-lab
npm install
npm run dev
```

Open `http://localhost:3000`.

### Checks and production preview

```bash
npm run lint
npm test
npm run build
npm run preview
```

`npm run lint` runs the TypeScript type check. `npm test` runs the lab test suite, including SQLite execution. The production build generates `dist/sw.js`, so use the production preview to test installation and offline behavior.

## Architecture

- **Frontend** uses React 19, TypeScript, Vite, Tailwind CSS, and Motion. Secondary views are lazy-loaded, with persistent navigation across hash-based routes.
- **SQLite labs** run `sql.js` WebAssembly in a Web Worker. The runner terminates queries that exceed four seconds. Each lab can restore its original seed data.
- **Web playground** runs editable code in a sandboxed iframe with a Content Security Policy that blocks external network requests. jQuery and Bootstrap are bundled locally.
- **Offline support** uses a build-generated service worker to precache the production app, including the SQLite worker, WebAssembly binary, and web playground bundles.
- **Persistence** uses `localStorage` for progress, favorites, recent activity, and motion preferences. Progress is specific to the current browser and does not sync across devices.

## Deploy to Vercel

Import the GitHub repository into Vercel. Use the repository root and these settings from `vercel.json`.

| Setting | Value |
| --- | --- |
| Framework preset | `Vite` |
| Build command | `npm run build` |
| Output directory | `dist` |

DOJO deploys as a static app without environment variables, an external database, or a server runtime.

## Author

**Soma Roy** · BCA, Brainware University · [GitHub](https://github.com/somaroyy97-spec)
