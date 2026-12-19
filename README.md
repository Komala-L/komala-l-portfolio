# 🌌 Komala L. — Developer Portfolio

[![Live Demo](https://img.shields.io/badge/Live_Portfolio-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://komala-l-portfolio.vercel.app/)
[![React](https://img.shields.io/badge/React-18.x-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6.x-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.x-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-13.x-8B5CF6?style=for-the-badge&logo=framer&logoColor=white)](https://www.framer.com/motion/)

> A high-craft, performance-first developer portfolio designed around an **Obsidian & Electric-Violet** aesthetic with seamless **Pearl Daylight** light-mode switching. Built to showcase Full Stack & Agentic AI engineering, real-time system architecture blueprints, verified internships, and credentials at a smooth 60fps.

🔗 **Live Site:** [komala-l-portfolio.vercel.app](https://komala-l-portfolio.vercel.app/)

---

## ✨ Key Highlights

- **Obsidian Dark & Pearl Light Theme Engine**: Defaults to Obsidian Dark (`#050507`) with a zero-flash pre-mount theme script, persistent `localStorage` state, and smooth cross-fading between custom Dark and Light 3D Hero sculptures.
- **0% → 100% Asset-Hydrating Preloader**: Preloads typography, studio portrait, and 3D hero assets before executing a hardware-accelerated curtain reveal (replayable anytime from the footer).
- **Seamlessly Blended 3D Hero Stage**: Custom 3D volcanic obsidian rock, translucent glass slab, and glowing electric-violet orbital ring blended directly into the architectural grid via CSS blend modes (`mix-blend-screen` / `mix-blend-multiply`), mouse-tracked 3D parallax, and floating ambient dust motes.
- **3D Perspective Tilt & Cursor Spotlight System**: Reusable `SpotlightCard` architecture delivering cursor-tracked metallic glare and tactile 3D tilt across Projects, Skills, Experience, Education, and Certifications.
- **Flagship Architecture Inspector**: Deep-dive case studies for **ArchLive AI** (voice-driven system design studio with Gemini Live + Groq fallback, `pgvector` RAG, chaos auto-heal, and 138 passing pytest tests), **Nexora** (AI-powered spatial & semantic people discovery across 30+ REST APIs with Socket.IO chat and Gemini moderation), and **Aegis Banking Backend** (ACID-compliant double-entry ledger), complete with custom animated visuals and a pinned-header, wheel-scrollable **System Architecture Blueprint** modal detailing request pipelines, security guarantees, and key REST/WebSocket endpoints—alongside 7 filterable secondary builds (including Soundify).
- **Filterable Skills Matrix**: Interactive 3D-tilt stack tiles spanning *AI / LLM*, *Frontend*, *Backend*, *Databases*, *Languages*, and *Tools & Cloud*, paired with a CS Fundamentals strip.
- **Interactive 3D Credential Deck**: 10 filterable certifications (*Engineering*, *Frontend*, *AI & DSA*, *Career*)—headlined by the **Oracle Cloud Infrastructure Certified AI Foundations Associate (1Z0-1122-26)**—featuring 3D hover tilt, holographic sheen, full certificate lightbox previews, credential IDs, and official verification links.
- **Verified Experience & 3-Tier Education**: Scroll-driven glowing timeline for internships at **Oasis Infobyte** and **EduNet Foundation (Microsoft Initiative)** with direct GitHub repository and certificate proof links, engineering metrics (`138` passing pytest tests, `30+` REST APIs, `ACID` ledger), plus a dedicated Education section covering BCA, PUC (PCMC), and SSLC with animated score bars.
- **Silky Scrolling & Accessibility**: Smooth inertia scrolling via **Lenis** (`data-lenis-prevent` isolated inside modals), GPU-composited animations, and full `prefers-reduced-motion` support via Framer Motion's `<MotionConfig>`.
- **Instant PDF Resume Download & Direct Contact**: One-click `Komala_L_Resume.pdf` download from both the Navbar and Hero, plus one-click email copy and direct social channels with zero third-party form overhead.

---

## 🛠️ Tech Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Core Framework** | React 18, TypeScript 5.8 | Strictly typed modular UI components |
| **Build & Tooling** | Vite 6, ESLint, `tsc -b` | Fast HMR dev server and verified production bundles |
| **Styling System** | Tailwind CSS 3, CSS Custom Properties | Responsive layout, Dark/Light theme tokens, glassmorphism |
| **Motion & Scroll** | Framer Motion 13, Lenis | Viewport choreography, 3D hover states, smooth wheel scroll |
| **Icons** | Lucide React | Crisp vector UI and engineering icons |
| **Typography** | Space Grotesk, Plus Jakarta Sans, JetBrains Mono | Display headings, readable body copy, monospaced technical badges |
| **Deployment** | Vercel | Continuous Git deployments and global edge CDN |

---

## 📂 Project Structure

```text
Komala-Portfolio/
├── public/
│   ├── certificates/              # 10 verified certification preview images (incl. Oracle AI)
│   ├── favicon.ico                # Custom 3D violet 'K' browser tab icon
│   ├── hero-obsidian-dark.png     # 3D obsidian rock sculpture (Dark Mode)
│   ├── hero-obsidian-light.png    # 3D obsidian rock sculpture (Light Mode)
│   ├── Komala_L_Resume.pdf        # Direct-download resume PDF
│   └── portrait.jpg               # Studio portrait for About Me section
├── src/
│   ├── components/
│   │   ├── About.tsx              # Engineering bio, 3 core pillars & aligned portrait
│   │   ├── Certifications.tsx     # Filterable 3D-tilt credential deck & lightbox modal
│   │   ├── Contact.tsx            # Direct email CTA, one-click copy & social channels
│   │   ├── Education.tsx          # 3-tier academic progression (BCA, PUC, SSLC)
│   │   ├── Experience.tsx         # Scroll-lit vertical timeline with proof & GitHub links
│   │   ├── Footer.tsx             # Brand stamp, social links & replayable loader button
│   │   ├── Hero.tsx               # Blended 3D sculpture, parallax tilt & primary CTAs
│   │   ├── Navbar.tsx             # Scroll-spy navigation, theme toggle & resume download
│   │   ├── Preloader.tsx          # 0%–100% asset-hydrating boot screen
│   │   ├── Projects.tsx           # 3 flagship case studies, Architecture modal & 7 builds
│   │   ├── Skills.tsx             # Filterable AI/Full-Stack 3D tiles & CS fundamentals
│   │   └── SpotlightCard.tsx      # Reusable cursor-spotlight & 3D perspective tilt card
│   ├── data/
│   │   └── portfolioData.ts       # Typed projects, endpoints, skills, education & certs
│   ├── hooks/
│   │   └── useTheme.ts            # Persistent Dark/Light theme state hook
│   ├── App.tsx                    # Lenis lifecycle, MotionConfig & section orchestration
│   ├── index.css                  # Theme tokens, architectural grid & glass utilities
│   ├── main.tsx                   # React DOM entry point
│   └── vite-env.d.ts              # Vite TypeScript declarations
├── index.html                     # Root HTML, fonts, zero-flash theme script & favicon
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

---

## ⚙️ Local Development

### Prerequisites
- **Node.js** `v18+`
- **npm**

### Setup & Commands

```bash
# 1. Clone the repository
git clone [https://github.com/Komala-L/komala-l-portfolio.git](https://github.com/Komala-L/komala-l-portfolio.git)
cd komala-l-portfolio

# 2. Install dependencies
npm install

# 3. Start the local development server
npm run dev
```

Open `http://localhost:5173` in your browser.

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start Vite development server with HMR |
| `npm run check` | Run strict TypeScript type-checking (`tsc -b --noEmit`) |
| `npm run build` | Type-check and compile optimized production assets into `dist/` |
| `npm run preview` | Serve the production `dist/` build locally on `http://localhost:4173` |
| `npm run lint` | Run ESLint across the codebase |

---

## 👩‍💻 Author

**Komala L.** — Full Stack & Agentic AI Engineer · Bengaluru, India

- **Portfolio:** [komala-l-portfolio.vercel.app](https://komala-l-portfolio.vercel.app/)
- **GitHub:** [github.com/Komala-L](https://github.com/Komala-L)
- **LinkedIn:** [linkedin.com/in/komala-l-dev](https://www.linkedin.com/in/komala-l-dev)
- **Email:** [lk0106687@gmail.com](mailto:lk0106687@gmail.com)

---

## 📜 License

Copyright © 2026 Komala L. All rights reserved.