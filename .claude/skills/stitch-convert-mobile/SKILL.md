---
name: stitch-convert-mobile
description: Convert a mobile-first Stitch design (HTML + PNG in _stitch/) into React components following the project's Atomic Design rules, structured so desktop responsive can be added later. Use when the user asks to convert/implement a Stitch screen, or mentions _stitch/.
---

# stitch-convert-mobile

Convert a mobile-first Stitch export from `_stitch/` into React + TypeScript + Tailwind v4, following CLAUDE.md strictly.

## Inputs

- Argument: the screen name or file in `_stitch/` (e.g. `baraanii jagsaalt`). If omitted, list `_stitch/` and pick the newest HTML/PNG pair, or ask if ambiguous.
- Read BOTH the `.html` (structure, classes, text) and the `.png` (visual truth). Where they disagree, trust the PNG.

## Steps

1. **Survey existing code first.** List `src/components/{atoms,molecules,organisms,templates}`, `src/types`, `src/lib`, `src/routes/index.tsx`. Reuse existing components (Button, Input, Badge, SearchBar, BottomNav, PageHeader, MainLayout, ...) and `src/lib/styles.ts` helpers instead of creating duplicates. Extend an existing one only if it stays backward compatible.
2. **Decompose** the design on paper before writing code: page → template → organisms → molecules → atoms. Never dump raw HTML into a page.
3. **Types** → `src/types/<feature>.ts`. Explicit interfaces for all domain data and every component's props. No `any`.
4. **Mock data** → constants/service in `src/lib/` or `src/services/` (e.g. `mock<Feature>.ts`) with a function shaped like a future API call, so it can be swapped for a TanStack Query hook in `src/hooks/`. No hardcoded text, lists or items inside components (static UI labels may be props with defaults).
5. **Atoms → molecules → organisms → template → page** (`src/pages/`). Bottom-up. Only the page/organism level owns state.
6. **Icons**: replace inline SVGs with `lucide-react` equivalents.
7. **Route**: register the page in `src/routes/index.tsx`.
8. **Cleanup**: delete a folder's `.gitkeep` once it has real files.

## Mobile-first, desktop-ready rules

- Write **base (unprefixed) Tailwind classes for mobile only**. Do NOT add `sm:/md:/lg:` variants now — desktop is a later step.
- Keep layout concerns in the **template** (shell, nav placement, max-width, page padding) and in organisms' **outer wrapper** classes, so desktop can later change them in one place (e.g. BottomNav → Sidebar swap in the template).
- Components accept an optional `className` prop merged onto the root, so parents can adjust at breakpoints.
- Don't hardcode viewport widths (`w-[390px]`, fixed heights) copied from Stitch; use fluid `w-full`, `flex`, `grid`, `gap`. Constrain with `max-w-*` + `mx-auto` in the template.
- Lists/grids: use a single-column `grid`/`flex-col` with a `gap` so adding `md:grid-cols-*` later is a one-class change.
- Navigation/filters should be data-driven (arrays in `src/lib` / `src/types`) so a sidebar variant can reuse the same data.

## Code constraints (from tsconfig.app.json)

- `import type` for type-only imports (`verbatimModuleSyntax`).
- No enums, namespaces, or parameter properties (`erasableSyntaxOnly`) — use union types / `as const`.
- No unused locals/params.
- Import via `@/` alias. Standard Tailwind v4 utilities only; no `tailwind.config.js`, no custom CSS unless needed for keyframes.

## Verify

Run `npx tsc -b` (the type-check for this repo). Plain `npx tsc --noEmit` checks nothing here because the root `tsconfig.json` has `files: []` — so use `-b`, which is the equivalent. Fix every error. Optionally run `npm run lint`. Do NOT run `npm run dev`.

## Output

Keep the final message short: list created/changed files grouped by atoms/molecules/organisms/templates/pages/types/lib, plus any Stitch details you couldn't match. Mention that desktop responsive is not yet added.
