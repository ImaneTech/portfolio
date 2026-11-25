# Imane Zouine — Cybersecurity Engineering Portfolio

A mission-control & telemetry-inspired personal portfolio showcasing cybersecurity engineering, web security, and full-stack development projects.

🌐 **Live Demo:** [portfolio.zouine-imane.workers.dev](https://portfolio.zouine-imane.workers.dev/)

---

## ⚡ Highlights

- **Aesthetic:** Mission-control HUD interface with an orbit ring, canvas starfield, scanner animations, and telemetry-styled monospace readouts.
- **Dual Theme:** Instant toggle between *"Deep Space"* (Dark) and *"Daylight Observatory"* (Light) with zero flash on load.
- **Bilingual (i18n):** Real-time English & French language switching.
- **Credentials & Artifacts:** Interactive certificate gallery with high-resolution inspection modals and direct PDF downloads.
- **Performance:** 100% static export with sub-second page loads and optimized asset delivery.

---

## 🛠 Tech Stack

- **Framework:** [Next.js](https://nextjs.org/) (Static Export / App Router)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Animations:** [Framer Motion](https://www.framer.com/motion/) & HTML5 Canvas
- **Icons:** [Lucide React](https://lucide.dev/) & [React Icons](https://react-icons.github.io/react-icons/)
- **Deployment:** [Cloudflare Workers](https://workers.cloudflare.com/) via [Wrangler](https://developers.cloudflare.com/workers/wrangler/)

---

## 🚀 Quick Start

### 1. Prerequisites
- **Node.js** >= 22 (see `.nvmrc`)
- **npm** or preferred package manager

### 2. Installation
```bash
git clone https://github.com/imaneTech/portfolio.git
cd portfolio
npm install
```

### 3. Run Locally
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📦 Build & Deployment

```bash
# Generate static production build in ./out
npm run build

# Deploy to Cloudflare Workers
npx wrangler deploy
```

---

## 📂 Key Architecture

- `lib/content.ts` — Centralized dictionary for all text (English & French).
- `lib/app-context.tsx` — Global theme & language state management.
- `components/` — Modular HUD & UI components (Hero, Experience, Projects, Certifications).
- `public/certs/` — Verified certificate assets & credentials.

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
