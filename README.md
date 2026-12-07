# PSYcenter

Source code of the PSYcenter website — the personal site of Tetiana Vykhodtseva,
clinical psychologist and hypnotherapist (psychology, psychotherapy, education).

Live site: https://lightsteelblue-skunk-822046.hostingersite.com

The site is a single-page React application with Ukrainian and Russian versions
(language is switched in the UI and stored in `localStorage` under the key `psy_lang`).
Pages: home, Mental Panacea course, practicum, hypnotic trances, about, public offer,
privacy policy and two articles.

## Tech stack

- **Frontend:** React 18, Vite 8, React Router 7, Tailwind CSS 3, shadcn/ui (Radix UI),
  framer-motion, lucide-react, react-helmet
- **Backend:** PocketBase (migrations and JS hooks in `apps/pocketbase`)
- **Monorepo:** Bun workspaces (`apps/*`)
- **Node:** 22 (see `.nvmrc`)
- **Package manager:** Bun (a `bun.lock` file is committed)

This project was generated and is hosted on the Hostinger Horizons AI Builder platform,
so some folders under `apps/web/plugins` (`visual-editor`, `site-pages`,
`session-journal`, `ecommerce-tracking`) are platform tooling rather than site code.

## Project structure

```
.
├── apps
│   ├── web                  # React front-end (Vite)
│   │   ├── src
│   │   │   ├── App.jsx      # routes + all sub-pages
│   │   │   ├── pages/LandingPage.jsx   # home page
│   │   │   ├── components/ui           # shadcn/ui components
│   │   │   ├── contexts, hooks, lib, api
│   │   ├── plugins          # Hostinger Horizons platform plugins
│   │   ├── public
│   │   ├── vite.config.js, tailwind.config.js, index.html
│   └── pocketbase           # PocketBase backend
│       ├── pb_hooks         # server-side JS hooks
│       └── pb_migrations    # database migrations
├── package.json             # workspace root scripts
└── bun.lock
```

## Getting started

Requirements: Node.js 22 and [Bun](https://bun.sh). For the backend you also need the
[PocketBase](https://pocketbase.io/docs/) binary available in your `PATH`
(the platform normally places it at `apps/pocketbase/pocketbase`; it is not committed).

```bash
bun install          # or: npm run setup
npm run dev          # runs the web app and PocketBase together
```

The web app starts on http://localhost:3000.

Front-end only:

```bash
npm run dev --prefix apps/web
```

## Build

```bash
npm run build        # outputs to dist/apps/web
npm run start        # previews the production build
npm run lint
```

## Environment variables

No `.env` file is committed. The variables below are read by the PocketBase app and by
the platform plugins; all of them are optional for running the front-end locally.

```
PB_SUPERUSER_EMAIL=
PB_SUPERUSER_PASSWORD=
PB_ENCRYPTION_KEY=
BUILDER_MAILER_API_URL=
BUILDER_MAILER_API_KEY=
BUILDER_MAILER_SENDER_ADDRESS=
ECOMMERCE_GA_ID=
ECOMMERCE_META_PIXEL_ID=
```

## Backend and third-party services

- **PocketBase** stores newsletter leads and contact-form submissions. The front-end
  talks to it through `apps/web/src/lib/pocketbaseClient.js` at the `/hcgi/platform`
  path. Database contents (`pb_data`) are **not** part of this repository.
- Booking and course enquiries link out to Telegram (`t.me/PSY_Center`).
- The site is deployed through Hostinger Horizons; there is no CI configuration here.

## Known limitations

- Photographs and some assets are embedded directly in `LandingPage.jsx` as base64
  `data:` URLs, which makes that file large.
- `apps/web/plugins` contains editor tooling of the hosting platform. It is required for
  the project to build as-is, but it is not part of the website's own functionality.
- The PocketBase binary and `pb_data` are not committed, so the backend needs to be
  initialised locally before the forms can be tested end to end.
- Page content is bilingual and hard-coded in the components (Ukrainian source strings
  with Russian translations next to them), there is no i18n library.
