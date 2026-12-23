---
name: stitch-convert-mobile
description: Convert a mobile-first Stitch design (HTML + PNG in apps/<app>/_stitch/) into React components following the project's Atomic Design rules, structured so desktop responsive can be added later. Takes the app (admin or buyer) as the first argument. With no screen argument it reads every HTML and screenshot in that app's _stitch/ and builds or updates each screen together with its related states (toast, modal/pop-up, error, empty). Use when the user asks to convert/implement a Stitch screen, or mentions _stitch/.
---

# stitch-convert-mobile

Convert a mobile-first Stitch export from `_stitch/` into React + TypeScript + Tailwind v4, following CLAUDE.md strictly.

## Target app

This is a monorepo. Decide the app first: `admin` or `buyer`.

- Use the first argument when it is `admin` or `buyer` (e.g. `/stitch-convert-mobile buyer sags`).
- Otherwise, if only one of `apps/admin/_stitch/`, `apps/buyer/_stitch/` contains designs, use that app. If both do and the request doesn't say which, ask.
- Below, `_stitch/` and `src/` mean `apps/<app>/_stitch/` and `apps/<app>/src/`. Read `apps/<app>/CLAUDE.md` before coding.
- Shared components are in `packages/ui/src` (`@oms/ui/...`), shared types and helpers in `packages/shared/src` (`@oms/shared/...`).

## Inputs

- **With a screen argument** (screen name or file in `_stitch/`, e.g. `baraanii jagsaalt`): convert that screen plus every screenshot related to it.
- **Without a screen argument**: read **everything** in `_stitch/` — every `.html` and every image (`.png`/`.jpg`, including `Screenshot ….png` files whose names say nothing). Do not ask which one; process them all.
- Read the `.html` for structure, classes and text, and view every image (the visual truth). Where they disagree, trust the image.

## Group files into screens and their states

Before writing code, build a map: **screen → its main design + related state screenshots**.

1. Each `.html` (or a full-page screenshot with no HTML) is a **screen**.
2. Look at every other image and attach it to the screen it belongs to (same header, same list/form, same colors, same data). Typical related states:
   - **Toast / snackbar** (success, warning, info notifications)
   - **Pop-up / modal / dialog / bottom sheet** (confirm delete, form, picker, filter sheet)
   - **Error state** (load failure, validation messages, network error)
   - **Empty state** (no data, no search results)
   - **Loading / skeleton**, selected / edit mode, open dropdown, etc.
3. Before coding, briefly print the map (e.g. `Product list ← main.html, SS-1 (empty), SS-2 (delete confirm modal)`). Ask the user only if an image truly can't be attached to any screen.
4. For each screen, check whether a page for it already exists (`src/pages/`, `src/routes/index.tsx`):
   - **Exists** → update it: add the missing states, components and visual changes. Don't rewrite working code.
   - **Missing** → create a new page and register the route.

## Steps

1. **Survey existing code first.** List `packages/ui/src` and `packages/shared/src` first, then the app's `src/components/{atoms,molecules,organisms,templates}`, `src/types`, `src/lib`, `src/routes/index.tsx`. Reuse existing components (Button, Input, Badge, SearchBar, BottomNav, PageHeader, MainLayout, ...) and `@oms/ui/lib/styles` helpers instead of creating duplicates. Create new components in the app; put one in `packages/ui` only when both apps use it identically. A change in `packages/` affects both apps. Extend an existing one only if it stays backward compatible.
2. **Decompose** the design on paper before writing code: page → template → organisms → molecules → atoms. Never dump raw HTML into a page.
3. **Types** → `src/types/<feature>.ts`. Explicit interfaces for all domain data and every component's props. No `any`.
4. **Mock data** → constants/service in `src/lib/` or `src/services/` (e.g. `mock<Feature>.ts`) with a function shaped like a future API call, so it can be swapped for a TanStack Query hook in `src/hooks/`. No hardcoded text, lists or items inside components (static UI labels may be props with defaults).
5. **Atoms → molecules → organisms → template → page** (`src/pages/`). Bottom-up. Only the page/organism level owns state.
6. **Icons**: replace inline SVGs with `lucide-react` equivalents.
7. **Route**: register the page in `src/routes/index.tsx`.
8. **Related states** (from the map above): implement each as a real UI state, not a separate page:
   - Toast → the existing `useToast` from `@oms/ui/hooks/useToast`, triggered by the page's action (save, delete, …).
   - Modal / dialog / bottom sheet → the existing `@oms/ui/organisms/{Modal,ConfirmDialog,AlertDialog}` + a feature-specific organism for its content, opened and closed by page state.
   - Error / empty / loading → render from the data state (`isLoading`, `isError`, empty array). Reuse `EmptyState` / `StatusMessage` when they exist.
   - Put the state texts (titles, messages, button labels) in mock/constant data, not in the JSX.
   - Mock data must make every state reachable (e.g. a mock function that can return empty or throw an error, or a delete button that opens the confirm modal and then shows the toast).
9. **Cleanup**: delete a folder's `.gitkeep` once it has real files.

## Mobile-first, desktop-ready rules

- Write **base (unprefixed) Tailwind classes for mobile only**. Do NOT add `sm:/md:/lg:` variants now — desktop is a later step.
- Keep layout concerns in the **template** (shell, nav placement, max-width, page padding) and in organisms' **outer wrapper** classes, so desktop can later change them in one place (e.g. BottomNav → Sidebar swap in the template).
- Components accept an optional `className` prop merged onto the root, so parents can adjust at breakpoints.
- Don't hardcode viewport widths (`w-[390px]`, fixed heights) copied from Stitch; use fluid `w-full`, `flex`, `grid`, `gap`. Constrain with `max-w-*` + `mx-auto` in the template.
- Lists/grids: use a single-column `grid`/`flex-col` with a `gap` so adding `md:grid-cols-*` later is a one-class change.
- Navigation/filters should be data-driven (arrays in `src/lib` / `src/types`) so a sidebar variant can reuse the same data.

## Code constraints (from tsconfig.base.json)

- `import type` for type-only imports (`verbatimModuleSyntax`).
- No enums, namespaces, or parameter properties (`erasableSyntaxOnly`) — use union types / `as const`.
- No unused locals/params.
- Inside an app import its own files via the `@/` alias; inside a package use relative imports. Standard Tailwind v4 utilities only; no `tailwind.config.js`, no custom CSS unless needed for keyframes.

## Verify

Run `npx tsc -b` from the repo root (the type-check for this repo). Plain `npx tsc --noEmit` checks nothing here because the root `tsconfig.json` has `files: []` — so use `-b`, which is the equivalent. Fix every error. Optionally run `npm run lint`. Do NOT run `npm run dev`.

## Output

Keep the final message short: the screen → screenshot map, which states were implemented and how to see each one, created/changed files grouped by atoms/molecules/organisms/templates/pages/types/lib, and any Stitch details you couldn't match. Mention that desktop responsive is not yet added.
Write the final summary and explanation in Mongolian Cyrillic.
