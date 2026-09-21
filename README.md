# sabrahul.com

Personal site of Rahul Kumar, independent backend, AI and cloud engineer.
Live at https://www.sabrahul.com.

## Stack

Vite, React, TypeScript, Tailwind CSS and shadcn/ui. Deployed on Vercel
(`vercel.json` rewrites all routes to `index.html` so deep links work).

## Editing content

Almost everything you would want to change lives in `src/data/`:

| File | What it holds |
|---|---|
| `site.ts` | Name, links, availability line, services, headline stats, process steps |
| `projects.ts` | Case studies shown on Home and Work |
| `experience.ts` | Roles and skills shown on About and Resume |

After adding or removing a project, add or remove its URL in `public/sitemap.xml`.

## Commands

```bash
npm install
npm run dev      # http://localhost:8080
npm run build
npm run lint
```
