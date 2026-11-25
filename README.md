# Imane Zouine — Cybersecurity Engineering Portfolio

A mission-control and telemetry-inspired personal portfolio highlighting cybersecurity engineering, web security, and full-stack development projects.

**Live Deployment:** [portfolio.zouine-imane.workers.dev](https://portfolio.zouine-imane.workers.dev/)

---

## Core Features

- **Design Concept:** Mission-control HUD interface featuring an orbit ring, canvas starfield, scanner animations, and telemetry-styled monospace readouts.
- **Theme Support:** Instant switching between Dark (Deep Space) and Light (Daylight Observatory) modes without theme flicker on initial load.
- **Bilingual Interface:** Real-time English and French language toggle.
- **Credentials & Artifacts:** Interactive certificate marquee with high-resolution modal inspection and direct PDF credential access.
- **Static Architecture:** Pre-rendered static export with optimized asset loading.

---

## Technical Stack

- **Framework:** Next.js (App Router, Static Export)
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion, HTML5 Canvas
- **Icons:** Lucide React, React Icons
- **Deployment & Hosting:** Cloudflare Workers (Static Assets) via Wrangler

---

## Getting Started

### Prerequisites

- Node.js >= 22 (refer to `.nvmrc`)
- npm, pnpm, or yarn

### Installation & Local Development

```bash
# Clone the repository
git clone https://github.com/imaneTech/portfolio.git
cd portfolio

# Install dependencies
npm install

# Start the local development server
npm run dev
```

The application will be available at `http://localhost:3000`.

---

## Build & Deployment

```bash
# Generate the static production build (outputs to ./out)
npm run build

# Deploy to Cloudflare Workers
npx wrangler deploy
```

---

## Project Structure

- `lib/content.ts` — Centralized copy dictionary for all English and French text.
- `lib/app-context.tsx` — Global theme and language state provider.
- `components/` — UI modules (Hero, Experience, Projects, Skills, Certifications).
- `public/certs/` — Verified certificates, images, and credential documents.

---

## License

This project is open-source under the [MIT License](LICENSE).
