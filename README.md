# Trammiee Landing Page

React + Vite starter based on the supplied **Trammiee Landing Page UX/UI & Motion Blueprint**.

## Requirements

- Node.js 20.19+ or 22.12+
- npm 10+ recommended

## Run locally

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

## Architecture decisions

- **React + Vite**: app foundation.
- **Bootstrap 5**: responsive grid and utility classes. Custom design remains in local CSS.
- **i18next + react-i18next**: locale management. Translation/content lives in JSON under `src/locales/{locale}/translation.json`.
- **Motion for React**: component-level reveal, stagger, hover and tab transitions.
- **GSAP + ScrollTrigger**: intentionally optional. Add only for signature scrub/pin moments (Hero zoom, Process progress, optional horizontal project rail).
- **lucide-react**: optional lightweight icon set used for simple UI icons.

## Add another language

1. Create `src/locales/{localeCode}/translation.json`.
2. Copy the same JSON key structure from `en/translation.json`.
3. Register the locale in `src/i18n.js` under `resources`.
4. Add the locale code and display label in `src/config/languages.js`.

No section component needs to be edited when adding a language, provided the JSON schema stays consistent.

## Where to edit content

- Main portfolio content: section namespaces under `src/locales/{locale}/`.
- Example: `src/locales/vi/hero.json` and `src/locales/en/hero.json`.
- Site-level email/social links: `src/data/site.json`.
- Language list: `src/config/languages.js`; namespace registration: `src/i18n.js`.
- Section presentation: each section's own `index.jsx` and `section.css`.
- Section-specific interaction logic: `section.js` in the relevant section folder.

## CSS loading order

`reset.css` → `tokens.css` → `bootstrap` → `public.css` → component/section CSS.

Keep Bootstrap first for layout primitives; local CSS after it for brand overrides. Do not put section-specific selectors in `public.css`.

## Motion rules

- Prefer `transform` and `opacity`.
- Honor `prefers-reduced-motion`.
- No scroll hijacking.
- Hover-only interactions must have a tap/click alternative.
- Mobile Process uses a vertical timeline; no pinning.
- The static content must remain understandable if animation is disabled.

## Before publishing

Replace demo images, sample email, sample project metrics, credentials and testimonials with verified content. The blueprint explicitly says not to invent results, client logos, testimonials, research impact or leadership claims.


## Optional GSAP enhancement

GSAP is deliberately not part of the default dependency list because most interactions are handled by Motion + CSS.
Add it only when implementing the pinned Process progress, scrubbed Hero zoom, or a justified desktop-only horizontal project rail:

```bash
npm install gsap @gsap/react
```

Suggested integration points:
- `src/components/sections/Hero/section.js` — scrubbed hero image zoom (only if needed).
- `src/components/sections/Process/section.js` — desktop pinned progress line; mobile must remain a normal vertical timeline.
- `src/components/sections/SelectedWork/section.js` — optional horizontal gallery on desktop.

Register `ScrollTrigger` inside the component effect and always clean up the GSAP context on unmount. Do not add a second animation system to an interaction already handled by Motion.

Official docs:
- GSAP: https://gsap.com/docs/v3/Installation/
- GSAP React guide: https://gsap.com/resources/React/
- ScrollTrigger: https://gsap.com/docs/v3/Plugins/ScrollTrigger/


## Locale JSON organisation

Each locale contains one JSON file per section/functional area:

```text
src/locales/
├── vi/
│   ├── common.json
│   ├── header.json
│   ├── hero.json
│   ├── insight.json
│   ├── about.json
│   ├── usp.json
│   ├── skills.json
│   ├── process.json
│   ├── selectedWork.json
│   ├── proofOfValue.json
│   ├── beyondTheWork.json
│   ├── journey.json
│   ├── beyondMyProfile.json
│   ├── whyMe.json
│   ├── testimonials.json
│   ├── finalCTA.json
│   └── footer.json
└── en/
    └── (same filenames and JSON keys)
```

Components load their own namespace with `useTranslation("hero")`, `useTranslation("skills")`, etc.
Header loads both `header` and `common`. Keep the same keys in every locale to avoid missing translations.
To add a language, create all namespace JSON files, import them in `src/i18n.js`, add the locale resource object and register the language in `src/config/languages.js`.
# tram_personal_project
