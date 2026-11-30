# Thaslima Banu — Developer Portfolio

React 19 · Vite · TypeScript · Tailwind CSS v4 · Framer Motion · Lucide

## Run
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build → dist/
npm run preview    # serve the production build
```

## Status
| Item | State |
|---|---|
| Résumé PDF | Done — `public/resume/Thaslima_Banu_React_Developer_Resume.pdf` (linked from nav, hero, contact) |
| MSA technologies / contributions / features | Done — `src/data/profile.ts` |
| SNA + MSA screenshots | Done — `public/projects/sna.jpg`, `public/projects/msa.jpg` |
| **Final domain** (placeholder `thaslimabanu.netlify.app`, not yet live) | **Pending** — update `index.html`, `public/robots.txt`, `public/sitemap.xml` after deploying |
| Contact | Email (mailto), copy-email, phone, LinkedIn, GitHub. There is no contact form (no backend is configured). |

All text content lives in `src/data/profile.ts`. Components only render it.

## Structure
```
src/
  data/profile.ts          ← all content
  components/
    ui/                    Section, Reveal, Button, Tag, Icons
    Nav, Hero, About, Skills, Experience,
    Projects, ProjectVisual, CaseStudies,
    Expertise, Education, Contact, Footer
  index.css                ← design tokens (@theme)
```

## Deploy on Netlify
Push to GitHub → Netlify "Add new site" → import repo. `netlify.toml` already sets
build command `npm run build`, publish dir `dist`, Node 22. After it is live, submit
`/sitemap.xml` in Google Search Console.

## Refreshing the project screenshots
```bash
npx playwright install chromium
npx playwright screenshot --viewport-size=1440,900 https://neuroscience.sg public/projects/sna.png
npx playwright screenshot --viewport-size=1440,900 https://muthupettaiassociation.sg public/projects/msa.png
```
Then update the `image:` paths in `src/data/profile.ts`.
