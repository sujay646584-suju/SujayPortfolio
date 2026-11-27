# Technical Architecture Recommendation — Sujay B Portfolio

## 1. Recommended Tech Stack

### Primary Recommendation: **React 18 + TypeScript + Vite + Tailwind CSS**
- **Why this fits best:**
  1. **Proven in Sujay's own codebase:** Verified directly in `C:\Users\sujay\MajorProject\Major_Project\frontend\package.json` (React 18.3.1, TypeScript 5.7.3, Vite 6.1.0, Tailwind CSS 3.4.17).
  2. **Zero-backend simplicity:** Static bundling deploys cleanly to **Vercel**, **Netlify**, **Cloudflare Pages**, or **GitHub Pages** with no server upkeep.
  3. **Typed content model:** Keeping project and skill data in `src/data/` enforces strict status tags (`Implementation & GitHub Published`, `In Progress`, `Pending Verification`, `Proposed`) so unverified items never appear prematurely on the live site.

---

## 2. Information Architecture (IA)

1. **Sticky Navbar:** Brand (`Sujay B`), links (`About`, `Skills`, `Projects`, `Education`, `Contact`), `Resume` CTA, Light/Dark theme toggle.
2. **Hero Section:** Name, role positioning (*Information Science & Engineering Student · Aspiring Software & Full-Stack Developer*), concise summary, primary CTAs.
3. **About & Education:** Concise narrative + structured timeline (B.E. ISE at NIE Mysuru, 2024–Present; Diploma in Civil Engineering at 77%).
4. **Skills Matrix (Project-Backed):** Domain-grouped skills mapped directly to verified projects — no proficiency percentages or "Expert" badges.
5. **Projects Showcase (Status-Separated):**
   - Filterable by status (`All`, `Completed / Published`, `In Progress`, `Proposed`).
   - *Pending Verification* projects remain staged in `docs/` until verified, rather than being published with incomplete/guessed details.
   - Detailed Case Study Modal for deep technical inspection (e.g., Urban Heat Hotspot Detection's 30m Landsat 8 pipeline, NDVI/NDBI feature decoupling, FastAPI + Leaflet architecture).
6. **Contact & Footer:** Verified email, GitHub, LinkedIn, and clean footer.

---

## 3. Proposed Repository Structure

```text
Portfolio/
├── docs/                          # Phase 0 discovery, inventory & planning docs
│   ├── PROFILE.md
│   ├── PROJECTS.md
│   ├── PROJECT_SOURCE_INVENTORY.md
│   ├── CONTENT_CHECKLIST.md
│   ├── TECHNICAL_ARCHITECTURE.md
│   └── DEVELOPMENT_ROADMAP.md
├── public/
│   ├── resume/                    # Verified Resume PDF (when provided)
│   └── images/projects/           # Project screenshots & diagrams
├── src/
│   ├── components/
│   │   ├── layout/                # Navbar, Footer, SectionWrapper
│   │   ├── sections/              # Hero, About, Skills, Projects, Education, Contact
│   │   └── ui/                    # Badge, Button, ProjectCard, ProjectModal, ThemeToggle
│   ├── data/
│   │   ├── profile.ts
│   │   ├── skills.ts
│   │   └── projects.ts
│   ├── types/
│   │   └── portfolio.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```
