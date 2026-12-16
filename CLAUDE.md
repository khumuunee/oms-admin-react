# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` — Vite dev server. **Do not run it unless explicitly asked**; assume it is already running externally.
- `npm run build` — `tsc -b && vite build`
- `npm run lint` — Oxlint (config in `.oxlintrc.json`; not ESLint)
- `npm run preview` — serve the production build
- `npx tsc -b` — type-check. Run it after finishing a component or page. (Plain `tsc --noEmit` checks nothing here: the root `tsconfig.json` has `files: []` and only references `tsconfig.app.json` / `tsconfig.node.json`.)

No test runner is configured.

## Stack

React 19 + TypeScript + Vite, Tailwind CSS v4 (`@tailwindcss/vite`, `@import "tailwindcss"` in `src/index.css`), React Router v7 (`react-router-dom`, data router), TanStack Query v5, Lucide React icons. The backend will be a Cloudflare Hono REST API (not yet wired up).

## Architecture

- Entry [src/main.tsx](src/main.tsx) wires `QueryClientProvider` → `RouterProvider`. Routes are declared in one array in [src/routes/index.tsx](src/routes/index.tsx) via `createBrowserRouter`; add new pages there.
- Import with the `@/` alias for `src/` (defined in both [vite.config.ts](vite.config.ts) and `tsconfig.app.json`; keep them in sync).

### Folder layout (Atomic Design — follow strictly)

- `src/components/atoms/` — smallest UI elements (Button, Input, Badge, Label, Spinner)
- `src/components/molecules/` — simple combinations of atoms (FormField, SearchBar, CardHeader)
- `src/components/organisms/` — complex self-contained sections (Navbar, Sidebar, FilterPanel, ProductCard)
- `src/components/templates/` — page-level layout wrappers (MainLayout, AuthLayout, DashboardLayout)
- `src/pages/` — route-level components; compose templates and organisms
- `src/hooks/` — custom hooks and TanStack Query hooks (`useQuery`, `useMutation`)
- `src/services/` — API client and endpoint functions
- `src/types/` — shared interfaces and types
- `src/lib/` — utilities, constants, query client configuration

Remove a folder's `.gitkeep` once real files are added to it.

## Converting Stitch designs to React

When converting Stitch HTML/CSS or screenshots:

1. Never dump raw HTML into one page; decompose into atoms / molecules / organisms / templates.
2. Define an explicit props interface for every component. No `any`.
3. Replace inline SVGs with `lucide-react` icons where an equivalent exists.
4. Extract hardcoded text, lists and mock items into `src/types/` plus mock data constants/services, so they can later be swapped for TanStack Query hooks.
5. Use standard Tailwind v4 utilities. Do not create `tailwind.config.js` or custom CSS files unless strictly needed for animations/keyframes.

## TypeScript constraints

`tsconfig.app.json` enables `verbatimModuleSyntax` (use `import type` for type-only imports), `erasableSyntaxOnly` (no enums, namespaces, or parameter properties), and `noUnusedLocals`/`noUnusedParameters` (unused code fails the build).

## Workflow

Keep responses and explanations concise; focus on clean code edits.
