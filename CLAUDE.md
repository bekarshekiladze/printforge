# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

PrintForge is a Next.js 16 (App Router, React 19, Tailwind v4) storefront for 3D-printable models, rebuilt from the static HTML in `printforge_mockup/`, with data in a local SQLite database.

## Commands

- `npm run dev`: dev server on http://localhost:3000
- `npm run build` / `npm start`: production build and serve
- `npm run lint`: ESLint (flat config, `eslint-config-next` core-web-vitals + typescript)
- Seed the database (creates `printforge.db` in the repo root; it is gitignored):
  - `npx tsx scripts/seeds/seed_categories.ts`
  - `npx tsx scripts/seeds/seed_models.ts`

There is no test setup.

## Architecture: Feature-Sliced Design on top of the App Router

- **`app/` (root) holds routing only.** Route files are thin re-exports, e.g. `export { ModelsPage as default } from "@/pages/models";`. Layouts (`app/layout.tsx`, `app/3d-models/layout.tsx`) compose widgets. Put real UI in `src/`, not here.
- **`src/` holds the FSD layers**, top to bottom: `app` (global styles and fonts only), `pages`, `widgets`, `features`, `entities`, `shared`. A layer imports only from layers below it.
- **Every slice exposes a public API through `index.ts`** (`export * from "./ui/..."`), and implementation goes under `ui/` (or other segments). Import slices through their index (`@/widgets/navbar`), never through deep paths.
- **The root `pages/` folder is a deliberate decoy** (its README says "Decoy, don't delete."). It stops Next.js from treating `src/pages` as a Pages Router directory. Don't delete it or add files to it.
- **Path alias:** `@/*` resolves to `./src/*` first, then `./*`. So `@/pages/...` means `src/pages`, and `@/scripts/data/...` falls through to the root `scripts/`.

## Data

- `src/shared/db` exports `getDBConnection()`, which uses the `sqlite` + `sqlite3` drivers to open `printforge.db` from `process.cwd()`. It is server-only.
- Tables: `models (id, name, description, likes, image, category, dateAdded)` and `categories (slug PK, name)`. `models.category` holds a category slug.
- Seed source data is in `scripts/data/*.json`. Seeds use `INSERT OR REPLACE`, so re-running them is safe.
- Pages and widgets still render hard-coded mockup content (e.g. `ModelPage`, `CategoriesNav`). Wiring them to the DB is the work in progress.

## Next.js config notes

- `next.config.ts` enables `cacheComponents` and `partialPrefetching`, and runs CSS through `@tailwindcss/turbopack`. Check the bundled docs in `node_modules/next/dist/docs/` for how caching and dynamic data work under `cacheComponents` before you fetch data in pages.
- Route props use the global `PageProps<"/route">` / `LayoutProps<"/route">` types.
- Static assets: images used by the app are in `public/img/` (`public/img/img/` is a duplicate copy).
