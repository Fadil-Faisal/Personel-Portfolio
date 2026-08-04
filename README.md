<div align="center">

# 🧭 Fadil Faisal — Personal Portfolio



A personal portfolio designed like an engineering drawing — a self-assembling schema diagram, a title-block hero, and a commit-log timeline in place of a generic "about me" paragraph.

[![Next.js](https://img.shields.io/badge/Next.js-14-000000?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-11-0055FF?style=for-the-badge&logo=framer&logoColor=white)](https://www.framer.com/motion/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](LICENSE)

🔗 **[Live site](https://personel-portfolio-ddbm.vercel.app/)**

</div>

---

## 📖 About The Project

Most developer portfolios look the same — a hero with a gradient, a grid of project cards, a form nobody fills out. This one is built around a different premise: since the work itself is systems (ML pipelines, ETL, multi-service architectures), the *site* should look like the diagrams that describe that work. The hero features a schema diagram that draws itself in on load, connecting four domains — ML, Mobile, Full-Stack Web, Data — to a central node. The About section reads like a commit log instead of a biography. Nothing is decorative for its own sake; every visual choice ties back to how the work actually gets built.

---

## 🛠️ Built With

| Category | Stack |
|---|---|
| **Framework** | ![Next.js](https://img.shields.io/badge/Next.js-000000?style=flat-square&logo=next.js&logoColor=white) (App Router) |
| **Language** | ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white) |
| **Styling** | ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white) |
| **Animation** | Framer Motion (scroll-triggered reveals, SVG path-drawing, reduced-motion aware) |
| **Icons** | Lucide React |
| **Deployment** | Vercel (site) · Docker multi-stage build (self-hostable) |

---

## ✨ Features

- 🎨 Custom design system — navy/paper/blueprint/amber palette, Space Grotesk + Inter + IBM Plex Mono
- 🖋️ Hero section styled as an engineering title block, with a self-assembling SVG schema diagram
- 📜 Commit-log-style About timeline instead of a prose biography
- 💼 Experience section covering current and past roles
- 🧩 Bento-style Showcase grid pulling from a typed `content/projects.ts` — featured projects get larger cells, others collapse into a compact row
- 🏷️ Achievements strip and an Involvement section for extracurricular/community roles
- 📄 Downloadable résumé (`/resume.pdf`) linked from the nav, Hero, and Contact
- ♿ Full keyboard focus states and `prefers-reduced-motion` support throughout
- 🐳 Production-ready multi-stage Dockerfile for self-hosted deployment

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
git clone https://github.com/Fadil-Faisal/Personel-Portfolio.git
cd Personel-Portfolio

npm install
```

### Running locally

```bash
npm run dev
```

Open **http://localhost:3000**.

### Building for production

```bash
npm run build
npm start
```

`next.config.js` sets `output: 'standalone'`, so the production build is self-contained for containerized deployment.

---

## 💻 Usage

**Adding a new project** — edit `content/projects.ts`:

```ts
{
  slug: 'new-project',
  title: 'New Project',
  category: 'web', // 'ml' | 'mobile' | 'web' | 'data' | 'agent'
  oneLiner: 'One sentence describing what it does.',
  stack: ['Next.js', 'PostgreSQL'],
  githubUrl: 'https://github.com/Fadil-Faisal/new-project',
  featured: true,
  size: 'standard', // 'standard' | 'wide' | 'tall'
}
```

The Showcase grid picks it up automatically — no changes needed elsewhere.

**Running with Docker:**

```bash
docker build -t portfolio .
docker run -p 3000:3000 portfolio
```

---

## 🗺️ Roadmap

- [ ] Fill in real details for the Involvement section (`components/InvolvementSection.tsx` currently has a `// TODO` placeholder for IEEE involvement specifics)
- [ ] Add project screenshots/case-study pages instead of GitHub-link-only cards
- [ ] Fill the reserved `tall` (9:16) grid slot with an actual demo video
- [ ] Add basic analytics (privacy-respecting — e.g. Vercel Analytics or Plausible)
- [ ] Add unit tests for the timeline/grid data transforms

---

## 🤝 Contributing

This is a personal site, but if you spot a bug or have a suggestion:

1. Fork the repository
2. Create a branch (`git checkout -b fix/your-fix`)
3. Open a Pull Request with a clear description

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for details.

---

## 📬 Contact

**Fadil Faisal** — [LinkedIn](https://www.linkedin.com/in/fadilfaisal) · [GitHub](https://github.com/Fadil-Faisal) · fadilfaisalk@gmail.com

Live site: **[personel-portfolio-ddbm.vercel.app](https://personel-portfolio-ddbm.vercel.app/)**

</div>
