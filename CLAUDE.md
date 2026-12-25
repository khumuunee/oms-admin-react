# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

OMS (order & supply management) monorepo, npm workspaces. One git repo; each app is deployed to Cloudflare separately.

- `apps/admin` (`@oms/admin`) — admin side. See [apps/admin/CLAUDE.md](apps/admin/CLAUDE.md).
- `apps/buyer` (`@oms/buyer`) — customer (худалдан авагч) side. See [apps/buyer/CLAUDE.md](apps/buyer/CLAUDE.md).
- `packages/ui` (`@oms/ui`) — shared design system: atoms, generic molecules/organisms, `lib/styles`, toast, `theme.css`.
- `packages/shared` (`@oms/shared`) — React-free domain types and helpers (order/product/payment types, status labels, formatting).

## Commands (run from the repo root)

- `npm run dev` (both apps) / `npm run dev:admin` (port 5173) / `npm run dev:buyer` (port 5174) — **do not run unless explicitly asked**; assume they are already running externally.
- `npm run build:admin` / `npm run build:buyer`
- `npx tsc -b` — type-checks every app and package. Run it after finishing a component or page. (Plain `tsc --noEmit` checks nothing: the root `tsconfig.json` only has `references`.)
- `npm run lint` — Oxlint (config in `.oxlintrc.json`; not ESLint)
- Add a dependency to one app: `npm install <pkg> -w @oms/buyer`. There is a single root `package-lock.json`.

No test runner is configured.

## Stack

React 19 + TypeScript + Vite, Tailwind CSS v4 (`@tailwindcss/vite`), React Router v7 (`react-router-dom`, data router), TanStack Query v5, Lucide React icons. The backend will be a Cloudflare Hono REST API (not yet wired up); until then each app has its own in-memory mocks, so data does not flow between apps.

## Package boundaries

- Packages are consumed as TypeScript source (no build step) via subpaths: `@oms/ui/atoms/Button`, `@oms/shared/types/order`. No barrel files.
- Inside a package use relative imports; `@/` works only inside apps. Packages never import from apps, and apps never import from each other. `@oms/shared` must not depend on React or `@oms/ui`.
- Put something in a package only when both apps use it **identically**. Anything whose behavior, data or permissions differ (`OrderCard`, `ProductCard`, login forms) stays in each app, as do routes, session, services and mocks. When in doubt, keep it in the app.
- Shared layouts and forms take app-specific parts (nav items, user menu, session, submit actions) as props. `MainLayout`, `PageHeader` and `UserMenu` have a thin wrapper in each app that passes them; pages import the wrapper, not the `@oms/ui` version.
- A change in `packages/` affects and redeploys both apps: check both.
- Order/payment status values and order status labels live only in `@oms/shared`. Never redefine them in an app.

## App architecture (same in every app)

- `src/main.tsx` wires `QueryClientProvider` → `RouterProvider`. Routes are declared in one array in `src/routes/index.tsx`; add new pages there.
- `@/` is the alias for the app's own `src/` (defined in both `vite.config.ts` and `tsconfig.app.json`; keep them in sync).
- Data flow: `types → services/mock → services → hooks → organisms → pages`. Texts go in `src/lib/*Messages.ts`.

### Folder layout (Atomic Design — follow strictly)

- `src/components/atoms|molecules/` — app-specific only; check `@oms/ui` first
- `src/components/organisms/` — complex self-contained sections
- `src/components/templates/` — page-level layout wrappers
- `src/pages/` — route-level components; compose templates and organisms
- `src/hooks/` — custom hooks and TanStack Query hooks
- `src/services/` — API client and endpoint functions
- `src/types/`, `src/lib/` — app-only types and utilities

## Converting Stitch designs to React

Designs go in `apps/<app>/_stitch/` (git-ignored). When converting:

1. Never dump raw HTML into one page; decompose into atoms / molecules / organisms / templates.
2. Define an explicit props interface for every component. No `any`.
3. Replace inline SVGs with `lucide-react` icons where an equivalent exists.
4. Extract hardcoded text, lists and mock items into types plus mock data constants/services, so they can later be swapped for TanStack Query hooks.
5. Use standard Tailwind v4 utilities. Design tokens live in `packages/ui/src/theme.css`. Do not create `tailwind.config.js` or custom CSS files unless strictly needed for animations/keyframes.

## TypeScript constraints

`tsconfig.base.json` enables `verbatimModuleSyntax` (use `import type` for type-only imports), `erasableSyntaxOnly` (no enums, namespaces, or parameter properties), and `noUnusedLocals`/`noUnusedParameters` (unused code fails the build).

## Workflow

- Keep responses and explanations concise; focus on clean code edits.
- Prefix commits with the area: `admin:`, `buyer:`, `ui:`, `shared:`.
