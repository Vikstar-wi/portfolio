# Vikas Gunjal — Portfolio Website

Built with **React 19 + Vite + Tailwind CSS v4 + Framer Motion**.

## 🚀 Local Development

```bash
npm install
npm run dev
# → http://localhost:5173
```

## 📦 Production Build

```bash
npm run build
# Output goes to /dist
```

## ☁️ Deploy to Netlify (easiest)

**Option A — Drag & Drop:**
1. Run `npm run build`
2. Go to https://app.netlify.com/drop
3. Drag the `dist/` folder onto the page
4. Done — live URL in seconds

**Option B — Git-connected:**
1. Push repo to GitHub
2. Go to https://netlify.com → New site from Git
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Deploy

## ☁️ Deploy to Vercel

```bash
npm install -g vercel
vercel          # follow prompts
# Framework: Vite
# Build: npm run build
# Output: dist
```

Or connect via https://vercel.com → Import Git Repository.

## 📁 Folder Structure

```
src/
├── components/     # Navbar, Footer, ScrollProgress, LoadingScreen, Icons
├── sections/       # Hero, About, Skills, Projects, Experience, Contact
├── layouts/        # SectionWrapper (shared layout + animation wrapper)
├── hooks/          # useScrollProgress, useActiveSection
├── data/           # portfolio.js (all your real content)
└── utils/          # (extend as needed)
```

## ✏️ Updating Content

All your content lives in **`src/data/portfolio.js`**:
- Add new projects to the `projects` array
- Update skills in the `skills` array
- Change personal info in `personalInfo`

No other files need to change for content updates.
