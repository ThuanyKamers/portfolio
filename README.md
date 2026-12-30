# Portfolio – Thuany Paula Kamers

[![CI](https://github.com/ThuanyKamers/portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/ThuanyKamers/portfolio/actions/workflows/ci.yml)
[![Deploy](https://github.com/ThuanyKamers/portfolio/actions/workflows/deploy.yml/badge.svg)](https://github.com/ThuanyKamers/portfolio/actions/workflows/deploy.yml)
[![CodeQL](https://github.com/ThuanyKamers/portfolio/actions/workflows/codeql.yml/badge.svg)](https://github.com/ThuanyKamers/portfolio/actions/workflows/codeql.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

**English** · [Português](README.pt-BR.md)

My personal portfolio website, built with React and TypeScript.

**Live site:** https://thuanykamers.github.io/portfolio/

![Portfolio screenshot](docs/screenshot.png)

## Stack

- React 19 + TypeScript
- Vite
- Tailwind CSS (plus styled-components in a few components)
- i18next / react-i18next
- Three.js
- GSAP (ScrollTrigger, ScrollSmoother) and Framer Motion
- EmailJS
- Supabase (Realtime chat)
- GitHub Actions + GitHub Pages

## Features

- Five languages (English, Portuguese, Spanish, German and French) with i18next. English ships with the page and the others load on demand. Each language has its own address (`/pt/`, `/es/`, `/de/`, `/fr/`) with its texts and hreflang links already in the HTML
- Security-console look: dark grid background, cyan accents and self-hosted Inter, Space Grotesk and JetBrains Mono fonts
- 3D globe built with Three.js that shows my experience by country, loaded only when its section gets close
- Writeups section with my latest TryHackMe notes, each one readable as a page inside the site (pulled from the TryHackMe-Studies repo at build time)
- Recruiter page (button in the top-right corner, `#recruiters`) with a one-minute summary and English and German CV PDFs to download
- Project filter (development, security, community)
- Command menu with Ctrl/⌘ + K to jump to a section, open the chat, switch language or mute sounds
- Interface sounds made with the Web Audio API, with a mute button in the header
- A hidden terminal for curious visitors (hint: check the browser console)
- Scroll and page animations with GSAP and Framer Motion
- Contact form with EmailJS: the visitor confirms their e-mail with a code before the message is sent
- Live visitor chat with Supabase Realtime, styled like a phone, where each visitor picks a name and a flag or stays anonymous
- Installable as an app (web manifest and service worker)
- Custom 404 page in the same console style, with a 3D cube made in pure CSS
- Search-friendly: Open Graph preview image, structured data (schema.org Person), canonical URL and sitemap
- Visit counter in the footer
- Lint and build checks on every pull request, CodeQL security scanning, and automatic deploy to GitHub Pages on every push to `main`

## Run locally

Requirements: Node.js 20 or newer (the version is pinned in `.nvmrc`, so `nvm use` picks it up).

```bash
npm install
cp .env.example .env   # then fill in your EmailJS, Supabase and GIPHY values
npm run dev
```

| Script | What it does |
| --- | --- |
| `npm run dev` | Starts the dev server (fetches the latest writeups first) |
| `npm run build` | Type-checks and builds the site into `dist/` |
| `npm run preview` | Serves the build at http://localhost:4173/portfolio/ |
| `npm run lint` | Runs ESLint |
| `npm run cv` | Rebuilds the English and German CV PDFs in `public/cv/` from the site texts (needs Playwright with Chromium) |

Before each build, `scripts/` pulls the latest TryHackMe writeups. The TryHackMe profile numbers are only refreshed in GitHub Actions; a local build uses the saved copy in `src/data/`, so your working tree stays clean.

### Environment variables

| Variable | Used for |
| --- | --- |
| `VITE_EMAILJS_PUBLIC_KEY` | EmailJS public key |
| `VITE_EMAILJS_SERVICE_ID` | EmailJS service |
| `VITE_EMAILJS_TEMPLATE_CONTACT` | Template for the contact message |
| `VITE_SUPABASE_URL` | Supabase project for the visitor chat |
| `VITE_SUPABASE_ANON_KEY` | Public Supabase key (access is limited by row-level security) |
| `VITE_GIPHY_API_KEY` | GIF search in the chat |

For the deployed site, the three EmailJS values are stored as repository secrets and passed to the build in `.github/workflows/deploy.yml`.

## Project structure

```
public/            images, icons, web manifest, service worker and 404 page
scripts/           run before the build: fetch the TryHackMe profile numbers and the latest writeups
  cv/              builds the CV PDFs (npm run cv)
src/
  assets/fonts/    self-hosted Inter, Space Grotesk and JetBrains Mono
  components/      header, footer, globe, project card, command menu, hidden terminal and UI components
    chat/          visitor chat (panel, profile form, GIF picker)
  sections/        page sections (Hero, Recruiters, Work Experience, Tech Stack, Projects, Writeups, Achievements, Contact)
  locales/         translations, one file per language
  data/            list of writeups and saved TryHackMe profile numbers
  styles/          global styles and design tokens, one file per section
  lib/             Supabase client
  utils/           small helpers (sounds, smooth scrolling to a section, asset paths)
  i18n.ts          language setup
  App.tsx          page layout and scroll setup
.github/workflows/ lint and build checks, deploy to GitHub Pages
supabase/          SQL for the chat table, its security policies and rate limit
```

## Security

Found a problem? Please report it privately, as described in [SECURITY.md](SECURITY.md).

## License

This project is licensed under the [MIT License](LICENSE).
