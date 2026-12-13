<div align="center">

<a href="https://horbachov.com">
  <img src="./docs/banner.png" alt="Anastasiia Horbachova — Full-Stack Software Engineer (horbachov.com)" width="100%" />
</a>

<br />

[![Live Portfolio](https://img.shields.io/badge/Live_Site-horbachov.com-134E3A?style=for-the-badge&logo=cloudflarepages&logoColor=white)](https://horbachov.com)
[![Download CV](https://img.shields.io/badge/Download_CV-PDF-B91C1C?style=for-the-badge&logo=adobeacrobatreader&logoColor=white)](./frontend/public/Anastasiia_Horbachova_FullStack.pdf)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-anastasiia--horbachova-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/anastasiia-horbachova)
[![Email](https://img.shields.io/badge/Email-horbachova.site%40gmail.com-1F3A5F?style=for-the-badge&logo=gmail&logoColor=white)](mailto:horbachova.site@gmail.com)

[![Vitest](https://img.shields.io/badge/Unit_Tests-170_Passing_(Vitest)-2A9D8F?style=flat-square&logo=vitest&logoColor=white)](./frontend/src)
[![Playwright](https://img.shields.io/badge/E2E_Tests-8_Passing_(Playwright)-2EAD33?style=flat-square&logo=playwright&logoColor=white)](./e2e/portfolio.spec.ts)
[![LaunchKit Shop](https://img.shields.io/badge/npm-@greenfield--taster%2Flaunchkit--shop-CB3837?style=flat-square&logo=npm&logoColor=white)](https://www.npmjs.com/package/@greenfield-taster/launchkit-shop)
[![LaunchKit Landing](https://img.shields.io/badge/npm-@greenfield--taster%2Flaunchkit--landing-CB3837?style=flat-square&logo=npm&logoColor=white)](https://www.npmjs.com/package/@greenfield-taster/launchkit-landing)

</div>

---

## 👋 At a Glance — Engineering Profile

I am a **Full-Stack Software Engineer** based in **Ludwigshafen am Rhein, Germany** with **3+ years** of commercial experience building and shipping **React 19, TypeScript, Node.js, and PostgreSQL** web applications end-to-end — from database schemas and API integrations to accessible, token-driven UIs.

- **Payments, Webhooks & Order Sync:** HMAC-signed payment gateway integrations, idempotent webhook handlers, and automated refund workflows.
- **Authentication & API Security:** OAuth 2.0 + custom JWT access/refresh token rotation (`httpOnly` cookies, silent `401` retry interceptors), phone + OTP verification with rate limiting, and `Zod` schema validation.
- **Multi-Vendor API Orchestration:** Unified abstraction and server-side caching layers across heterogeneous third-party logistics & external APIs.
- **Real-Time & Design Engineering:** Resilient WebSocket/SignalR messaging (exponential-backoff reconnect, synced read state, optimistic Redux UI), adaptive Three.js WebGL interfaces, and 430+ token WCAG-accessible design systems.

> **Open to full-time Software Engineering roles:** **Remote across Germany / EU** or **Hybrid in the Rhein-Neckar & Rhein-Main regions** *(Ludwigshafen, Mannheim, Heidelberg, Mainz, Darmstadt, Frankfurt, Karlsruhe)*.

---

## 🚀 Featured Production Work, Live Demos & Open Source

| Project | Stack & Focus | Engineering Highlights | Links |
| :--- | :--- | :--- | :--- |
| **horbachov.com**<br>*(This Repository)* | `React 19` · `TypeScript 6` · `Three.js` · `GSAP` · `Vite 8` · `SCSS` | Single-page WebGL portfolio with adaptive GPU quality tiers (`high` / `low` / `still`), system + persistent light/dark themes, strict keyboard/ARIA accessibility, JSON-LD SEO, and **170 Vitest + 8 Playwright** tests. | [**Live Site ↗**](https://horbachov.com)<br>[Download CV](./frontend/public/Anastasiia_Horbachova_FullStack.pdf) |
| **Just Sleep** | `React 19` · `TypeScript` · `MedusaJS v2` · `Node.js` · `PostgreSQL` | Full-stack e-commerce platform: 6 custom backend modules, **20+ REST endpoints**, WayForPay **HMAC-MD5 webhooks & refunds**, OTP + Google OAuth 2.0, **3 delivery carriers** unified behind one server-side cache, `Resend` + `React Email`. | [Experience Case Study ↗](https://horbachov.com/#experience) |
| **LaunchKit**<br>*(Shop & Landing)* | `Node.js CLI` · `React 19` · `TypeScript` · `SCSS Tokens` · `Framer Motion` | **1,400+ npm downloads.** Two published open-source CLI scaffolders generating full React 19 storefronts (`auth`, `cart`, `checkout`) and bilingual animated landings with **170+ design tokens** computed from a single hex color. | [npm: launchkit-shop ↗](https://www.npmjs.com/package/@greenfield-taster/launchkit-shop) · [Repo](https://github.com/Greenfield-Taster/LaunchKit-Shop)<br>[npm: launchkit-landing ↗](https://www.npmjs.com/package/@greenfield-taster/launchkit-landing) · [Repo](https://github.com/Greenfield-Taster/LaunchKit-Landing) |
| **Unidragon / WoodTrick** | `React 19` · `TypeScript` · `Three.js` · `React Three Fiber` · `WebRTC` | Procedural 3D wooden-puzzle wordmark, live client-side 3D image-to-puzzle cutter, and browser jigsaw with **serverless P2P WebRTC multiplayer co-op**. | [**Live Demo ↗**](https://unidragon.pages.dev)<br>[Source Repo](https://github.com/Greenfield-Taster/woodtrick) |
| **Kryla Nadii** | `React 19` · `TypeScript` · `Vite` · `430+ SCSS Tokens` · `Cloudflare` | Public platform for a special-education & rehabilitation centre: **430+ CSS/SCSS tokens**, fluid `clamp()` typography across 42 breakpoints, **WCAG/ARIA** (`:focus-visible`, `prefers-reduced-motion`), and `EducationalOrganization` JSON-LD. | [**Live Site ↗**](https://kryla-nadii.pages.dev) |
| **КОНТРЛВЕ (`contrlve`)** | `React 19` · `Vite` · `TypeScript` · `Tailwind CSS v4` | Data-driven event showcase built around zero external animation libraries — pure CSS & `IntersectionObserver` motion on Cloudflare Pages. | [**Live Site ↗**](https://contrlve.pages.dev)<br>[Source Repo](https://github.com/Greenfield-Taster/contrlve) |
| **Cryptobit** | `React` · `TypeScript` · `Redux Toolkit` · `SignalR WebSockets` · `Docker` · `Azure` | Real-time customer support chat (infinite-scroll history, read receipts, typing indicators, exponential-backoff reconnect) + B2B admin analytics dashboard (`Recharts`, server-side pagination). | [Frontend Repo](https://github.com/Greenfield-Taster/cryptobit-2)<br>[ChatService Repo](https://github.com/Greenfield-Taster/ChatService) |

---

## 🛠 Core Technical Stack

| Domain | Technologies |
| :--- | :--- |
| **Languages** | TypeScript, JavaScript (ES2024+), SQL, HTML5, CSS3 / SCSS |
| **Frontend & UI** | React 19, Redux Toolkit, Next.js, Vue.js, Three.js / R3F, Tailwind CSS, shadcn/ui, Radix UI, Framer Motion, GSAP, i18next |
| **Backend & Integrations** | Node.js, Express.js, MedusaJS v2, REST API Design, WebSockets / SignalR, OAuth 2.0, JWT, Zod, Multer, Resend |
| **Data, Cloud & Testing** | PostgreSQL, MongoDB, Docker, GitHub Actions CI/CD, Cloudflare Pages, Microsoft Azure, Vite, Webpack, Vitest, Jest, Testing Library, Playwright |
| **AI-Assisted Engineering** | Claude AI, Gemini, MCP Servers, spec-driven agentic development workflows |

---

## 🏛 Architecture of This Portfolio (`horbachov.com`)

The site opens with a loading sequence that scrambles the `AH.` initials into place, revealing a hero over a live **Three.js** scene: a wireframe terrain flowing toward the camera under a field of stars, drawn dynamically in the active theme's color palette. Everything on the page is typed data in `frontend/src/data/` — adding a new role or project requires zero component edits.

- **A WebGL hero that runs smoothly everywhere:** Resolves a GPU quality tier at startup (`high`, `low` for mobile/integrated GPUs, `still` for `prefers-reduced-motion`), pauses rendering off-screen, locks mobile viewport height against address-bar jitter, and degrades gracefully to a painted CSS sky on WebGL context loss.
- **Motion that respects the reader:** Section reveals use `IntersectionObserver`, loader and scroll animations bypass cleanly under `prefers-reduced-motion`, and Lenis smooth scrolling activates on desktop pointers only.
- **Accessible by default:** Semantic landmarks and heading hierarchy, visible `:focus-visible` states on every interactive control, properly announced theme & navigation toggles, and decorative canvas hidden from assistive tech.
- **Search & Social Metadata:** Canonical tags, Open Graph & Twitter cards (`og.png`), `robots.txt`, `sitemap.xml`, and runtime-injected `Person` + `WebSite` JSON-LD schemas.
- **Automated Quality Gates:** **170 unit & component tests** (`Vitest 4` + `React Testing Library`) and **8 end-to-end browser tests** (`Playwright`) running against a production build.

### Repository Tech Choices

| Layer | Choice |
| :--- | :--- |
| **UI** | React 19, TypeScript 6 |
| **Build** | Vite 8 |
| **Styling** | SCSS with design tokens; Space Grotesk, Inter, and JetBrains Mono (`Fontsource`) |
| **3D & Motion** | `three` r186, GSAP (ScrambleText), Lenis |
| **Quality** | Vitest 4, Testing Library, Playwright, `oxlint` |
| **Local Orchestration** | .NET Aspire AppHost *(optional)* |
| **Hosting** | Cloudflare Pages (`main` auto-deploy) |

### Project Structure

```text
portfolio/
├── frontend/                   # Production SPA; the only folder deployed to Cloudflare Pages
│   ├── public/                 # Updated CV PDF, favicons, og.png, robots.txt, sitemap.xml, _headers
│   └── src/
│       ├── components/         # Nav, HeroCanvas, Loader, ProjectCard, ToolMarquee, StatTile, …
│       ├── sections/           # Hero, About, Experience, Projects, Stack, Contact
│       ├── data/               # Typed content: profile.ts, experience.ts, projects.ts, stack.ts, tools.ts
│       ├── hooks/              # Theme persistence, reduced motion, scroll reveal, Lenis, timeline progress
│       ├── lib/                # Pure helpers: reveal rules, scroll math, JSON-LD SEO builders
│       ├── three/              # WebGL hero scene, terrain noise, adaptive GPU quality tiers
│       └── styles/             # Design tokens, light/dark themes, fluid typography, reset
├── e2e/                        # Playwright end-to-end test suite
├── docs/                       # Editorial banner & design explorations
├── WebStarter.AppHost/         # Optional .NET Aspire AppHost for local orchestration
└── WebStarter.Server/          # Optional local server container (unused in production)
```

---

## ⚡ Getting Started Locally

**Prerequisites:** Node.js 22+ *(and .NET 10 SDK + Aspire CLI only if running via Aspire AppHost)*.

```bash
cd frontend
npm install
npm run dev
```

### Scripts

From `frontend/`:

| Script | Description |
| :--- | :--- |
| `npm run dev` | Starts Vite local development server |
| `npm run build` | Runs TypeScript check (`tsc -b`) and builds production bundle into `frontend/dist` |
| `npm run preview` | Serves production build locally |
| `npm test` | Runs all **170 Vitest unit & component tests** |
| `npm run lint` | Runs `oxlint` static analysis |

From the repository root:

| Script | Description |
| :--- | :--- |
| `npm run e2e` | Runs **Playwright E2E tests** against a fresh production build |

---

## 📫 Contact

- 🌐 **Live Portfolio:** [horbachov.com](https://horbachov.com)
- 📄 **CV / Resume (PDF):** [Anastasiia_Horbachova_FullStack.pdf](./frontend/public/Anastasiia_Horbachova_FullStack.pdf)
- 💼 **LinkedIn:** [linkedin.com/in/anastasiia-horbachova](https://www.linkedin.com/in/anastasiia-horbachova)
- ✉️ **Email:** [horbachova.site@gmail.com](mailto:horbachova.site@gmail.com)
