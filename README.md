# PSYcenter

Source code of the PSYcenter website — the personal site of Tetiana Vykhodtseva,
clinical psychologist and hypnotherapist (psychology, psychotherapy, education).

Live site: https://lightsteelblue-skunk-822046.hostingersite.com

The site is a single-page React application with Ukrainian and Russian versions
(language is switched globally and stored in `localStorage` under the key `psy_lang`;
locale codes are `uk` and `ru`, with legacy `ua` values supported).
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
│   │   │   ├── App.jsx      # routes + page imports
│   │   │   ├── pages/       # HomePage + separate route pages
│   │   │   ├── content/     # product, practicum and trance catalogs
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
npm run dev:local    # runs the web app and local PocketBase together
```

The web app starts on http://localhost:3000.

Front-end only:

```bash
npm run dev --prefix apps/web
```

## Build

```bash
npm run build        # outputs to dist/apps/web
npm run start        # original Hostinger backend entry point
npm run start:local  # local preview + local backend (after build)
npm run lint
```

## Environment variables

No `.env` file is committed. The variables below are read by the PocketBase app and by
the platform plugins; all of them are optional for running the front-end alone. The local backend launcher
generates the required superuser credentials and encryption key in `.env.local`.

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

- Photographs and some assets are embedded in `HomePage.jsx` and `content/products.js` as base64
  `data:` URLs, which makes that file large.
- `apps/web/plugins` contains editor tooling of the hosting platform. It is required for
  the project to build as-is, but it is not part of the website's own functionality.
- The PocketBase binary and `pb_data` are not committed, so the backend needs to be
  initialised locally before the forms can be tested end to end.
- Texts live in a single `src/i18n/translations.json` dictionary. Missing Russian
  translations are explicitly `null` and fall back to Ukrainian; localization is incomplete.

## Local PocketBase

Use the version in `apps/pocketbase/.pocketbase-version` (currently 0.42.3).
Download the matching macOS/Linux executable from https://pocketbase.io/docs/,
place it at `apps/pocketbase/pocketbase`, and make it executable (`chmod +x`).
The binary, database and `.env.local` files are excluded from Git.

`npm run dev:local` starts Vite and the local backend. The backend launcher generates
`apps/pocketbase/.env.local` on first run with a local superuser email, random
password and encryption key. Read that file locally to sign in; keep it private
and retain it alongside your local database. No production credentials are needed.
Set `PSYCENTER_LOCAL_API=http://127.0.0.1:8090` in `apps/web/.env.local` to enable
the frontend API proxy (also used by preview). Do not set it on Hostinger.

- Site: http://localhost:3000
- Local database admin: http://127.0.0.1:8090/_/
- Local backend only: `npm run dev:backend:local`
- Frontend only: `npm run dev:web`
- Apply local migrations without serving: `npm run migrations:local --prefix apps/pocketbase`
- Production build and local preview: `npm run build`, then `npm run start:local`
- Preview only (requires an already running backend for forms): `npm run preview`
- Original Hostinger commands: `npm run dev` and `npm run start` (unchanged)

Local bootstrap overrides the platform app URL and hides no dashboard controls.
Existing records from the hosted site are not copied. Outgoing email still needs
separate SMTP configuration; the Hostinger mail service is not configured locally.

The local setup does not change application forms or the shared database schema.
The existing email-only subscription/name requirement and contact message field
mismatch remain pending a comparison with the hosted schema. Local startup and
API connectivity do not mean these existing form issues are fixed.

## Translations

All website translations are stored in `apps/web/src/i18n/translations.json`:

```json
{
  "home": {
    "bookConsultation": {
      "uk": "Записатися на консультацію",
      "ru": "Записаться на консультацию"
    }
  }
}
```

Use stable `component.key` identifiers; keep keys unchanged when editing text.
`TranslationProvider` owns the current language, browser persistence and document
language. Components call `useTranslation()` and render `t('home.bookConsultation')`;
`setLanguage('uk' | 'ru')` and `toggleLanguage()` update every consumer.
The shared `LanguageSwitch` is present on every page. Existing saved `ua` preferences
are normalized to `uk`; no URL changes or external translation requests are involved.

A missing Russian value is `null`, not an empty string. It falls back to `uk` and
warns once per key in development. Unknown keys are displayed visibly and warned
about in development, rather than silently dropping content. Existing translation
text is preserved; unprovided translations still need author review.

Run `npm run test:i18n --prefix apps/web` to check dictionary integrity, language
normalization, fallback behavior, missing-key reporting and blocked browser storage.

## Stable localized layout and shared actions

Use `TranslatedText` for visible translated text whose size affects layout:

```jsx
<TranslatedText translationKey="home.heroDescription" />
```

It overlays the visible text and invisible, `aria-hidden` samples in one CSS grid
cell. Both languages participate in sizing at the current width, so labels and
paragraphs reserve enough space without fixed text heights or truncation. Each
sample has an explicit language for correct wrapping; fallback text is marked
Ukrainian. Use `t()` directly for metadata, input placeholders and accessible labels.
Never use translated strings as React keys: use the stable translation key or ID.

Use `ActionButton` for actions and button-like links. It wraps the existing UI Button
and provides `outline`, `primary`, `link`, `ghost` and `filter` variants, plus
`default`, `compact` and `icon` sizes. `loading` overlays a spinner without changing
the label's space and disables a native button. Use `type="submit"` for forms;
other native actions default to `type="button"`.

```jsx
<ActionButton onClick={openConsultation}>
  <TranslatedText translationKey="home.bookConsultation" />
</ActionButton>
<ActionButton asChild variant="outline">
  <Link to="/mental-panacea">
    <TranslatedText translationKey="home.learnAboutProgram" />
  </Link>
</ActionButton>
```

Keep normal navigation, article cards and inline legal references as links. `asChild`
preserves the Link/anchor element instead of nesting a button inside a link.

## Shared branding

`SiteTopBar` is mounted once in `App.jsx`, above all routes. Do not duplicate the
strip inside individual pages. `SiteLogo` is the shared branded link to `/`; pass
`className` to retain the header or footer typography. Both components use the
existing router and translation provider, so navigation preserves the language.

## Product-page navigation and details

Home, Mental Panacea, practicum and trance pages reuse `SiteHeader` and the single
menu list in `src/content/navigation.js`. Home-section links use `/#about`,
`/#services` and `/#contact`, so they also work from product routes. Existing other
page headers are unchanged. Active link styles and mobile navigation remain shared.

Practicum steps are an accessible Radix accordion on `/praktykum`; `#structure`
opens it, including when the hash changes on the current page. The trance collection
at `/transy#list` uses independently expandable cards. Existing descriptions and
availability states are retained; no audio player or checkout is simulated.

Catalogs are separate hash-based views: `/praktykum#catalog` renders the catalog
without the introduction or structure block, and `/transy#list` renders the
collection without repeating the introduction/free-practice block. Both have an
explicit Back link to the base product page and support direct entry. Trance cards
use equal grid rows and flex footers, keeping their outer dimensions consistent
when descriptions are expanded.
