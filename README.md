# Imane Zouine — Portfolio

Next.js 14 + Tailwind CSS + Framer Motion. Mission-control / telemetry
concept: an orbit ring, a twinkling starfield behind the hero, and
monospace labels styled like console readouts — cybersecurity framed as
tracking a trajectory rather than generic sci-fi decoration.

Includes dark mode ("deep space", default) and light mode ("daylight
observatory"), a full English/French toggle, and a CV download link in
both the nav and the contact section.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy

Push this to a GitHub repo, then connect it to Cloudflare Pages with:
- Build command: `npm run build`
- Build output directory: `out`
- Environment variable: `NODE_VERSION=22`

Every push to `main` redeploys automatically.

## Structure

```
app/
  layout.tsx        fonts, metadata, no-flash theme init script
  page.tsx           assembles all sections
  globals.css        theme tokens (CSS vars), starfield/caret styles
lib/
  content.ts          all EN/FR text lives here — one dictionary
  app-context.tsx      theme + language state (React context, localStorage)
components/
  Nav.tsx              theme toggle, language toggle, CV download
  Hero.tsx              starfield + orbit ring + boot-sequence animation
  SectionLabel.tsx      the small orbit-dot marker used before each section
  About.tsx, Experience.tsx, Projects.tsx, Skills.tsx,
  Certifications.tsx, Contact.tsx, Footer.tsx
public/
  CV_ZOUINE_Imane.pdf   served at /CV_ZOUINE_Imane.pdf — swap in a new
                         version any time by replacing this file
```

## Editing content

Everything — English and French — lives in `lib/content.ts` as one
dictionary keyed by section. Find the section, edit both language
entries, save. No CMS, no database, no need to touch component files
for text changes.

To update your CV: replace `public/CV_ZOUINE_Imane.pdf` with a new file
of the same name (or update the filename in `components/Nav.tsx` and
`components/Contact.tsx` if you rename it).

## Design tokens

| Token | Dark (deep space) | Light (daylight observatory) |
|---|---|---|
| Background | `#05070D` | `#F6F7FB` |
| Panel | `#0B0F1A` | `#FFFFFF` |
| Border | `#1B2333` | `#DCE1EA` |
| Text | `#EAF0FB` | `#12151C` |
| Muted text | `#7E8AA3` | `#5B6472` |
| Accent (amber) | `#E8A33D` | `#B06C14` |

Defined as CSS variables in `app/globals.css`, referenced by Tailwind in
`tailwind.config.ts` — this is what makes the theme toggle instant with
no flash of the wrong theme on load.

