# Sulav Sangraula — Portfolio

Personal portfolio website built with **TanStack Start**, **React**, **TypeScript**, and **Vite**—a full rebuild replacing an earlier static HTML, CSS, and JavaScript version.

## Features & Custom Components

- **Interactive terminal** (`Terminal.tsx`)
- **Coder window scene** (`CoderWindowScene.tsx`) with lighting state hook (`useRoomLights.ts`)
- **Ambient visuals & motion** (`CursorGlow.tsx`, `ScrollRail.tsx`, `Reveal.tsx`, `useInView.ts`)
- **Live clock & language toolbox** (`Clock.tsx`, `LanguageToolbox.tsx`)
- **File-based routing & SSR entry** via TanStack Start (`src/routes/`, `src/router.tsx`, `src/server.ts`)

## Tech Stack

- **Framework:** TanStack Start + React
- **Language:** TypeScript
- **Bundler:** Vite
- **Deployment Config:** Cloudflare Wrangler (`wrangler.jsonc`)
- **Tooling:** ESLint, Prettier

## Project Structure

```text
.
├── src/
│   ├── components/
│   │   ├── Clock.tsx
│   │   ├── CoderWindowScene.tsx
│   │   ├── CursorGlow.tsx
│   │   ├── LanguageToolbox.tsx
│   │   ├── Reveal.tsx
│   │   ├── ScrollRail.tsx
│   │   └── Terminal.tsx
│   ├── hooks/
│   │   ├── useInView.ts
│   │   └── useRoomLights.ts
│   ├── lib/
│   │   ├── error-capture.ts
│   │   ├── error-page.ts
│   │   └── utils.ts
│   ├── routes/
│   │   ├── __root.tsx
│   │   └── index.tsx
│   ├── router.tsx
│   ├── routeTree.gen.ts
│   ├── server.ts
│   ├── start.ts
│   └── styles.css
├── index.tsx
├── components.json
├── eslint.config.js
├── package.json
├── tsconfig.json
├── vite.config.ts
└── wrangler.jsonc
```

## Getting Started

```bash
git clone [https://github.com/Sulav16/portfolio.git](https://github.com/Sulav16/portfolio.git)
cd portfolio
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

> Deployment and preview scripts depend on your `package.json` and active host configuration (`wrangler.jsonc` is included for Cloudflare deployments).

## Author

**Sulav Sangraula** — IT student curious about modern technologies and building practical software.

- GitHub: [@Sulav16](https://github.com/Sulav16)
