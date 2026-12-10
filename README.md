# Tran Hong Minh — Full-Stack Developer Portfolio

Bilingual (**English / Vietnamese**) Full-Stack Developer Portfolio inspired by the Figma design system (`Poppins` + `Inter`, alternating obsidian `#0c0801`, warm charcoal `#24201a`, white `#ffffff`, stone `#dad9d8`, and royal blue `#2563eb`), powered by a **Ruby content/i18n pipeline**, **React + TypeScript + Vite**, and **Firebase Hosting**.

## Architecture

- **Content & i18n Source (Ruby + YAML)**:
  - `content/portfolio.en.yml` & `content/portfolio.vi.yml` hold all English and Vietnamese portfolio data.
  - `ruby/build_content.rb` (and `Rakefile`) validates EN/VI translation key parity and compiles strongly-typed TypeScript output into `src/data/generated/portfolio.ts`.
- **Frontend (TypeScript + React + Tailwind CSS)**:
  - 5 responsive pages: **Home**, **About**, **Projects** (with category filtering), **Skills & Certifications**, and **Contact** (with Recruiter FAQ).
  - Instant **EN / VI** language switcher in the Navbar with `localStorage` persistence.
- **Deployment (Firebase Hosting)**:
  - `firebase.json` serves `dist/` with SPA rewrites (`** -> /index.html`) and immutable asset caching.
  - `.github/workflows/firebase-deploy.yml` runs Ruby compilation, TypeScript build, and Firebase Hosting deploy automatically on push to `main`.

## Commands

```bash
# Install dependencies
npm install

# Run local dev server
npm run dev

# (When Ruby is installed) Recompile YAML -> TypeScript data
ruby ruby/build_content.rb
# or
rake content

# Production TypeScript + Vite build
npm run build

# Deploy to Firebase Hosting (update .firebaserc with your Firebase project ID first)
firebase login
firebase use <your-firebase-project-id>
npm run deploy:firebase
```

