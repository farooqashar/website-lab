# website-lab

100 different takes on [asharfarooq.xyz](https://asharfarooq.xyz/), with a gallery to browse the concepts. This is one static React app, not 100 separate deployments: each design has its own address from `/v/1` to `/v/100`. The gallery distinguishes live designs from planned concepts.

## Run it locally — no hosting account needed

Use Node.js 24 LTS:

```sh
npm ci
npm run dev
```

Open the URL Vite prints (normally `http://localhost:5173/`). Go to `/v/1`, `/v/11` or `/v/69` to try the newspaper, terminal and coupon circular. The terminal has seven portfolio commands plus `clear`; the coupon circular lets you add and remove clippings.

To check and preview the production build:

```sh
npm run typecheck
npm test
npm run build
npm run preview
```

## Share it on GitHub Pages — no Vercel needed

1. In [repository Pages settings](https://github.com/farooqashar/website-lab/settings/pages), set **Build and deployment → Source** to **GitHub Actions**.
2. Push to `main` or run **Deploy website lab to GitHub Pages** from the Actions tab.
3. When the workflow is green, open [farooqashar.github.io/website-lab/](https://farooqashar.github.io/website-lab/). Share an individual version using its path, e.g. `/website-lab/v/11`.

The workflow builds with `VITE_BASE=/website-lab/`. Vite creates a copy of the entry page as `dist/404.html`, allowing the app router to render directly opened version URLs on GitHub Pages. GitHub Pages may still return HTTP 404 for these direct URLs even though they render. For another static host, upload `dist/` and configure an SPA fallback to `index.html` if your host supports it. Use `VITE_BASE=/` (the default) for a domain root.

## Build variants in parallel

1. Find your assigned ID and concept in `src/data/concepts.ts`. Use `src/data/profile.ts` for the actual profile, project links, photos and résumé.
2. Add `src/variants/vNNN.tsx` with a default-exported React component that takes no required props. Example: `src/variants/v042.tsx` is discovered automatically at `/v/42`. No router, gallery or registry edits are needed.
3. Keep styles in a matching `vNNN.css` and scope them to a unique root class; Vite can keep CSS from previous variants loaded when visitors navigate. Use separate basenames for any private helpers or assets. Allow room for the floating Lab Bar at the bottom of the screen.
4. Keep project, résumé and contact links usable without completing a puzzle or navigating a long interaction. Use `GoalLink` from `src/components/GoalLink.tsx` (or call `trackGoal` directly for non-link controls). Pass your numeric ID, the goal (`project`, `resume`, or `contact`), and an optional fixed label such as a project title.

The lab records click counts in local storage only, by variant and goal. It does not send analytics, assign visitors to experiments, or collect results across browsers. After choosing three or four finalists, run a separate randomized experiment on the original site with one primary click goal per visit.
