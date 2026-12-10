# Tran Hong Minh — Full-Stack Developer Portfolio

[![Live on Firebase Hosting](https://img.shields.io/badge/Live_Demo-portfolio--tranhongminh.web.app-c6ff3d?style=for-the-badge&logo=firebase&logoColor=0a0a0b)](https://portfolio-tranhongminh.web.app)
[![GitHub Repo](https://img.shields.io/badge/GitHub-PORTFOLIO-8b5cf6?style=for-the-badge&logo=github&logoColor=white)](https://github.com/tranhongminh055/PORTFOLIO---TR-N-H-NG-MINH)

Bilingual (**English / Vietnamese**) Full-Stack Developer Portfolio designed with a **Cosmic Space Theme** (`#0a0a0b` obsidian sky, `#c6ff3d` neon lime, `#8b5cf6` violet, `#f5f3ee` ivory; `Space Grotesk`, `Bricolage Grotesque`, `Instrument Serif`, `Inter`, and `JetBrains Mono`), powered by **React + TypeScript + Vite + Tailwind CSS**, a **Ruby YAML i18n content pipeline**, and **Firebase Hosting**.

---

## Live URL

- **Production Site**: https://portfolio-tranhongminh.web.app
- **Firebase Project**: `portfolio-tranhongminh`
- **Repository**: https://github.com/tranhongminh055/PORTFOLIO---TR-N-H-NG-MINH

---

## Key Features

- **Cosmic Space Design System**:
  - Animated twinkling starfield, 4-point sparkles, diagonal shooting stars, and ambient violet/lime nebula glow (`src/components/SpaceBackground.tsx`).
  - Floating glassmorphic pill navigation bar (`Navbar.tsx`) and structured glassmorphic footer (`Footer.tsx`).
  - Cinema-grade **Cosmic Aperture Curtain** route transitions (`PageTransition.tsx`) plus smooth scroll-triggered reveals (`Reveal.tsx`, `AnimatedStat`).
- **6 Dedicated Pages**:
  - **Home (`/`)**: Editorial hero with inline glass ribbon pill, single **View CV / Xem CV** trigger, kinetic auto-scrolling marquee, 9 featured project cards with category filtering, personal introduction, capabilities, 4-step workflow, and academic credentials.
  - **Story (`/story`)**: Personal journey from curiosity to creation, 4 illuminated development chapters (`01`–`04`), core values accordion cards, and a real photo moments gallery (`public/moments/`).
  - **Projects (`/projects`)**: Complete showcase of 9 web, AI/desktop software, e-commerce, and game projects with direct live demo & GitHub repository links.
  - **About (`/about`)**: Recruiter-focused profile dossier covering Duy Tan University MIS (`Oct 2023 – June 2027`), engineering strengths, technical matrix, filterable chronological timeline, Google AI Essentials (Coursera), and SmartRec AI research.
  - **Skills (`/skills`)**: Categorized technology stack (Frontend, Backend & APIs, Databases & Cloud, DevOps & Workflow), verified Google AI certificate courses, and community activities.
  - **Contact (`/contact`)**: Direct Gmail Compose links, phone, GitHub, photo mosaic, and candidate career goals & expectations.
- **Interactive CV Viewer (`CvModal.tsx`)**: Smooth paper-reveal modal displaying `/Tran-Hong-Minh-CV.pdf` with toggleable Original PDF and Interactive views plus direct download.
- **Bilingual EN / VI Switcher**: Instant language toggle persisted in `localStorage` via `LanguageContext.tsx`, compiled from `content/portfolio.en.yml` and `content/portfolio.vi.yml` by `ruby/build_content.rb`.
- **Consistent Desktop Layout on Mobile**: Configured with `<meta name="viewport" content="width=1360" />` and `min-width: 1280px` so mobile browsers render the full desktop composition cleanly scaled to screen width.

---

## Featured Projects (9)

| Project | Category | Links |
| --- | --- | --- |
| **EduTrack – Student Management** | Web App | [Live Site](https://edu---track.web.app/) · [GitHub](https://github.com/tranhongminh055/edutrack) |
| **Elearning Software** | Desktop & AI Software | [GitHub](https://github.com/tranhongminh055/e-learning) |
| **VIBIO – Movie Streaming** | Web App | [Live Site](https://vibio-6d50b.web.app/login/) · [GitHub](https://github.com/tranhongminh055/Vibio) |
| **ThaoVyStore – Online Cake Shop** | E-Commerce | [Live Site](https://thao-vy-store.web.app/login.html) · [GitHub](https://github.com/tranhongminh055/thao-vy-store) |
| **White Queen – Biometric Landing** | Website | [Live Site](https://white-queen-attendance.netlify.app/#landing) · [GitHub](https://github.com/tranhongminh055/White-Queen-Attendance) |
| **Vibio Technology** | Website | [Live Site](https://vibiotechnology-dis.web.app/) |
| **White Queen – Lecturer App** | Desktop Software | [GitHub](https://github.com/tranhongminh055/White-Queen-Attendance) |
| **Decision Retail Studio 2026** | Desktop DSS Software | [GitHub](https://github.com/tranhongminh055/Decision-Retail-Studio-2026) |
| **Dead Island Survival** | Unity 3D Game | [GitHub](https://github.com/tranhongminh055/Dead_Island_Survival) |

---

## Project Structure

```text
.
├── .github/workflows/firebase-deploy.yml   # Automated Ruby + Vite + Firebase CI/CD
├── content/
│   ├── portfolio.en.yml                    # English portfolio content
│   └── portfolio.vi.yml                    # Vietnamese portfolio content
├── public/
│   ├── Tran-Hong-Minh-CV.pdf               # Official CV PDF
│   ├── hero-minh.jpg / profile-minh.png    # Owner portraits
│   ├── moments/                            # Story page personal & DTU photos
│   ├── projects/                           # Project preview thumbnails
│   └── figma-v2/                           # Space theme graphic assets
├── ruby/build_content.rb                   # Compiles YAML -> TypeScript data
├── src/
│   ├── components/                         # Navbar, Footer, SpaceBackground, PageTransition, CvModal, Reveal
│   ├── context/                            # LanguageContext (EN/VI), CvContext
│   ├── data/                               # types.ts & generated/portfolio.ts
│   ├── pages/                              # HomePage, StoryPage, ProjectsPage, AboutPage, SkillsPage, ContactPage
│   └── utils/                              # Gmail compose URL helper
├── .firebaserc                             # Bound to portfolio-tranhongminh
├── firebase.json                           # Hosting config (dist/ + SPA rewrites)
├── Rakefile & Gemfile                      # Ruby pipeline tasks
└── package.json                            # React 19, Vite 6, TypeScript 5, Tailwind CSS 4
```

---

## Local Development & Deployment

```bash
# 1. Install dependencies
npm install

# 2. Run local dev server
npm run dev

# 3. (Optional, when Ruby is installed) Recompile YAML -> TypeScript
ruby ruby/build_content.rb
# or: rake content

# 4. Build TypeScript + Vite bundle
npm run build

# 5. Deploy to Firebase Hosting (portfolio-tranhongminh)
firebase login
npm run deploy:firebase
```

---

## Contact

- **Name**: Tran Hong Minh (`Trần Hồng Minh`)
- **Location**: Da Nang City, Vietnam
- **Email**: [mt1479233@gmail.com](mailto:mt1479233@gmail.com)
- **GitHub**: [@tranhongminh055](https://github.com/tranhongminh055)
