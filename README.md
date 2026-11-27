# Sujay B — Personal Developer Portfolio

A fast, static personal portfolio built with **React 18**, **TypeScript**, **Vite**, **Tailwind CSS**, **React Router**, **Lucide Icons**, and **Framer Motion**.

## Sections & Features

- **Single-page homepage** (`Home`, `About`, `Skills`, `Education`, `Projects`, `Resume`, `Contact`) with smooth scrolling and responsive navigation.
- **Project Detail Routes** (`/projects/:slug`) for all 8 projects, separating verified, in-progress, and pending-verification entries.
- **One-Page Printable Resume** with a **Print / Save as PDF** button and optional PDF download slot.
- **404 Handling** (`*` route) and `vercel.json` SPA rewrite configuration.

## Local Setup & Build

```bash
# 1. Install dependencies
npm install

# 2. Start local dev server
npm run dev

# 3. Type-check and build for production
npm run build
```

## Updating Placeholders

Edit `src/data/profile.ts` to add your verified:
- `email`
- `github`
- `linkedin`
- `resumePdfUrl` (place your PDF in `public/resume/` and reference `/resume/your-file.pdf`)

Edit `src/data/projects.ts` to update project statuses, repositories, and verified details.

## Deploying to Vercel

1. Initialize Git (if not already initialized) and push this repository to GitHub:
   ```bash
   git init
   git add .
   git commit -m "feat: initial portfolio website"
   git branch -M main
   git remote add origin <YOUR_GITHUB_REPO_URL>
   git push -u origin main
   ```
2. Go to [vercel.com](https://vercel.com), click **Add New Project**, and import your GitHub repository.
3. Vercel will auto-detect **Vite** (`Build Command: npm run build`, `Output Directory: dist`).
4. Click **Deploy** and verify your live `.vercel.app` URL.
