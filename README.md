# Oopsie 🫧

> *Well, that wasn't supposed to happen.*

Oopsie is a collection of genuinely useful little browser tools wrapped in a cute, friendly website. The site gets a bit more mischievous the longer you use it. It's useful first and chaotic second.

Everything runs in the browser. There's no backend, no database, no API keys, and no accounts. It's built for GitHub Pages.

---

## Features

### The mini-tools
| Tool | What it does |
| --- | --- |
| 💌 **Cute Card Maker** | Birthday, friendship, appreciation, congrats, thank-you, and random cards. Edit the recipient, sender, title, and message, and choose from 4 templates, 8 colors plus a custom color, 6 decoration patterns, 5 fonts, and 24 emojis. The preview updates live and exports as a **PNG** (1200×840). |
| 🏷️ **Name Generator** | Usernames, nicknames, funny names, gaming tags, cute names, grand titles, and fantasy characters. Builds names from large word pools, with copy-to-clipboard and saved favorites. |
| 🌈 **Mood Generator** | Pick one of 10 moods to get a description, a matching color, an interpretation, a recommendation, and an activity, all remixed on every run. |
| 🧩 **Quiz Maker** | Build multiple-choice quizzes (up to 30 questions with 2–6 answers each), preview them, then save, edit, play, and score them. Includes 3 built-in personality quizzes and a trivia quiz. |
| 🎡 **Decision Maker** | An animated spinning wheel with custom options (up to 16), 5 presets, removing and resetting options, and occasional commentary. |
| ✨ **Sticker Maker** | Combine emojis, text, 6 shapes, colors, decorations, tilt and size, and a die-cut border, then export a **transparent PNG** (600×600). |

### The personality system
- **Pip**: an original SVG mascot with 7 expressions (happy, excited, confused, sleepy, shocked, mischievous, disappointed). Pip lives in the bottom-right corner, comments now and then, celebrates achievements, and can be poked.
- **Random events**: notifications, Pip remarks, and tool-specific jokes. Every event has a cooldown, and chance alone decides whether one fires.
- **Progressive chaos**: for the first few interactions nothing odd happens. As you keep using the site, event rates rise and new kinds of mischief unlock.
- **Button betrayal**: a few non-navigation buttons sometimes change their label, wiggle, comment, or open a pointless confirmation dialog. **The action always still happens.**
- **Fake loading sequences**: silly messages on a fixed timer, so they always finish.
- **Anti-repetition**: a deck picker cycles through each pool of lines so messages don't repeat back to back.

### Also included
- 16 achievements based on real stats, with progress bars, secret achievements, and unlock toasts
- Settings: sound toggle (**muted by default**) and volume, animations, reduced motion, surprise frequency (off, rare, normal, chaotic), light/dark/system theme, reset achievements, and clear all data
- Tool search and filters, favorite tools, recently used tools, and a daily message that is the same all day
- Toasts, accessible modals with focus trapping and Escape to close, a skip link, keyboard-friendly controls, and visible focus rings
- Responsive layouts for desktop, tablet, and mobile
- A custom 404 page
- Persistence in LocalStorage, with every key prefixed `oopsie:`

---

## Tech stack

- **React 18** + **Vite 5** (JavaScript)
- **React Router 6** (`HashRouter`, which works on GitHub Pages)
- **lucide-react** for icons
- **@fontsource** packages (Fredoka, Nunito, Caveat, Pacifico, Space Mono). The fonts are bundled locally, so there are no external font requests.
- Custom CSS design system (`src/styles/tokens.css`)
- The Canvas API for PNG export and the Web Audio API for synthesized sound effects. Neither needs an extra library.

All dependencies are free and open source.

---

## Project structure

```
.github/workflows/deploy.yml   GitHub Pages CI/CD
public/favicon.svg             Pip favicon
src/
  components/                  Navbar, Footer, Pip, PipCompanion, Toasts, Modal,
                               SillyButton, FakeLoader, ToolCard, ColorSwatches…
  context/AppContext.jsx       Settings, stats, achievements, events, toasts, Pip
  data/                        Tools, messages, achievements, names, moods, quizzes
  hooks/                       useCopy, useDocumentTitle
  pages/                       Home, Explore, ToolPage, Achievements, About, Settings, NotFound
  styles/                      tokens, base, components, pages, tools
  tools/                       CardMaker, NameGenerator, MoodGenerator, QuizMaker,
                               DecisionMaker, StickerMaker
  utils/                       canvas, random, sound, storage
index.html
vite.config.js
```

---

## Running locally

Requires **Node.js 18+**.

```bash
npm install
npm run dev
```

Then open **http://localhost:5173/**.

## Building

```bash
npm run build     # outputs to dist/
npm run preview   # serves the production build at http://localhost:4173/
```

---

## Deploying to GitHub Pages

1. **Create a repository** on GitHub. Any name works (this one lives at [justsomerandomcoder/OOPSIE](https://github.com/justsomerandomcoder/OOPSIE)).
2. **Push this project** to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial Oopsie"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
   git push -u origin main
   ```
3. In the repository, go to **Settings → Pages** and under **Build and deployment → Source**, choose **GitHub Actions**.
4. The workflow in `.github/workflows/deploy.yml` runs on every push to `main`. It installs dependencies with `npm ci`, builds the site, uploads `dist/`, and deploys with the official `actions/deploy-pages` action into the `github-pages` environment.
5. The site goes live at **https://YOUR_USERNAME.github.io/YOUR_REPO/**. For this repo: **https://justsomerandomcoder.github.io/OOPSIE/**.

### Repository name doesn't matter
`vite.config.js` uses a relative base (`base: './'`), so every asset loads relative to `index.html`. The same build works at `/OOPSIE/`, `/oopsie/`, a user site, or any other path, with no config changes. GitHub Pages paths are case-sensitive, so this is safer than hardcoding the repo name.

### Why HashRouter?
GitHub Pages serves static files only. Refreshing a URL like `/OOPSIE/explore` would return a 404. With `HashRouter`, URLs look like `/OOPSIE/#/explore`, so the server only ever serves `index.html` and refreshes always work.

---

## Privacy

Oopsie stores everything (settings, favorites, saved names, quizzes, achievements) in your browser's LocalStorage. Nothing is sent anywhere. Use **Settings → Clear all saved data** to wipe it.

---

Made with love, pastel, and a few questionable decisions. 🫧
