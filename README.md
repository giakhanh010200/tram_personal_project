# Trammiee Landing Page

Single-page portfolio built with React and Vite, in Vietnamese (default) and English.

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

## Stack

- **React + Vite**
- **Bootstrap 5** (CSS only): grid and layout utilities
- **i18next + react-i18next**: localisation
- **Motion** (`motion/react`): scroll-linked, drag and transition animation
- **lucide-react**: interface icons

Some effects are hand-written with CSS, SVG, canvas and `IntersectionObserver`.

## Page structure

Order as rendered by `src/App.jsx`:

| Part | Anchor | Content namespace | What it does |
| --- | --- | --- | --- |
| `ScrollEffects` | | | Scroll progress bar, card reveal and pointer glow |
| `Header` | | `header`, `contact` | Navigation, language select, contact modal |
| `Hero` | `#top` | `hero`, `common` | Canvas brush reveal between two portraits, marquee, floating icons, CV download |
| `About` | `#about` | `about` | Mood board with flip cards (draggable from 992px) |
| `EducationJourney` | `#journey` | `journey`, `beyondMyProfile` | Typed search intro, clouds, curved timeline with a paper plane |
| `SelectedWork` | `#work` | `selectedWork` | Project reel (pinned horizontal scroll from 992px) and case-study modal |
| `WhyMe` | `#why` | `whyMe` | Stacking cards |
| `Testimonials` | `#testimonials` | `testimonials` | Hanging notes, floating reactions, envelope email CTA |
| `Footer` | | `footer` | Brand, social links, back to top |

The contact form has no backend. Submitting it opens the visitor's email app through a `mailto:` link.

## Where to edit

- **Text and projects:** `src/locales/{vi,en}/<namespace>.json`. Keep the same keys in both languages.
- **Name, brand, email, phone, location, socials, CV link:** `src/data/site.json`. Phone and location are hidden in the contact modal while empty.
- **CV file:** `resumeUrl` points to `/files/tram-resume.pdf`, so place it at `public/files/tram-resume.pdf`.
- **Hero portraits:** `src/assets/images/hero-person.webp` and `hero-panda.webp`. Keep the same aspect ratio so the layers line up.
- **Layout and styling:** each section folder under `src/components/sections/`.

### Timeline entries

The timeline lists education first, then experience:

- Education comes from the tab in `beyondMyProfile.json` whose `label` contains `Education` or `Học vấn`. Other tabs are not shown.
- Experience comes from `items` in `journey.json`.

### Projects

Each entry in `projects` (`selectedWork.json`) accepts `id`, `title`, `category`, `period`, `role`, `outcome`, `link`, `client`, `team`, `timeline`, `coverImage`, `coverAlt`, `metrics`, `challenge`, `objective`, `strategy`, `execution`, `result`, `tools` and `blocks`.

- `blocks` supports `image` (`src`, `alt`, `caption`, `layout`), `text` (`value`) and `heading` (`value`).
- An empty `coverImage` shows the project number instead.
- Image paths such as `/images/project-1-overview.png` are served from `public/images/`.
- Metrics without a `value` are hidden.
- A `visible: false` flag has no effect at present.

## Add another language

1. Copy `src/locales/en/` to `src/locales/{code}/` and translate the values.
2. In `src/i18n.js`, import the files, add them to `resources` and add the code to `supportedLngs`.
3. Add the language to `src/config/languages.js`.
4. Update the text that lives in components:
   - `EducationJourney/index.jsx`: `QUERY`, `TYPE` and the Education tab pattern.
   - `About/index.jsx`: the `KEYWORDS` highlight pattern.

## Styling

Global load order (`src/main.jsx`): Bootstrap → `reset.css` → `tokens.css` → `public.css` → `motion.css` → `sections.css`. Component CSS is imported by each component.

Fonts:

- Self-hosted: Megascope Max and Decofun (`src/assets/fonts/`)
- Google Fonts, imported from CSS: Bricolage Grotesque, Montserrat, Dancing Script

## Motion guidelines

- Prefer `transform` and `opacity`.
- Honor `prefers-reduced-motion` in new effects.
- Hover-only interactions need a tap or click alternative.
- Content must stay readable with animation disabled.

## Before publishing

- Replace the sample email and the generic social links in `site.json`.
- Replace placeholder education, experience and project content, and add project images.
- Add the CV file.
- Publish only verified results, metrics and testimonials.