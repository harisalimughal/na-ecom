# Services Nav Hover Dropdown — Design Spec

**Date:** 2026-07-09
**Scope:** `startup-nextjs/` — the "Services" item in the desktop header
navigation only.

## Goal

Add a hover dropdown under the "Services" nav item listing the first 4
services (Amazon, Walmart, TikTok Shop, eBay Store Management), without
losing the existing click-to-`#features` navigation behavior.

## Decisions

- **Click behavior:** Clicking "Services" still scrolls to `#features`, same
  as today. The dropdown is an additive hover affordance, not a replacement.
- **Dropdown item links:** All 4 dropdown items link to `#features` (same
  anchor as the "Services" label) since there are no individual per-service
  pages. They exist to preview the service list, not to deep-link.
- **Desktop only:** The dropdown only appears at the `lg:` breakpoint and up
  (hover doesn't apply to touch devices). On mobile, "Services" keeps
  navigating directly on tap, unchanged from current behavior. No mobile
  toggle logic is added for this item.
- **Reuse existing machinery:** The Header component already has a fully
  styled submenu `<div>` (hover-reveal via CSS `group-hover`, used today by
  any menu item that has a `submenu` and no `path`). This work reuses that
  same markup/styling rather than building a new dropdown from scratch.

## Architecture

### Data — `src/components/Header/menuData.tsx`

Add a `submenu` array to the existing "Services" entry (`id: 3`):

```ts
{
  id: 3,
  title: "Services",
  path: "#features",
  newTab: false,
  submenu: [
    { id: 31, title: "Amazon Store Management", path: "#features", newTab: false },
    { id: 32, title: "Walmart Store Management", path: "#features", newTab: false },
    { id: 33, title: "TikTok Shop Management", path: "#features", newTab: false },
    { id: 34, title: "eBay Store Management", path: "#features", newTab: false },
  ],
},
```

The `Menu` type (`src/types/menu.ts`) already declares `path?` and
`submenu?` as independently optional — no type changes needed, and no other
menu item is affected.

### Rendering — `src/components/Header/index.tsx`

Currently the per-item render logic is a strict either/or: `menuItem.path ?
<Link>... : <p onClick=... + submenu div>`. This is changed so:

- If `menuItem.path` is set, render the `Link` as today (same classes, same
  click-to-anchor behavior), but if `menuItem.submenu` is also present, add
  a small chevron icon after the label (reusing the existing chevron SVG
  already used by submenu-only items) so visitors have a visual cue a
  dropdown exists.
- The submenu `<div>` (existing styling: `submenu dark:bg-dark ...
  lg:group-hover:visible lg:group-hover:top-full ...`) is rendered whenever
  `menuItem.submenu` exists, independent of whether `menuItem.path` is also
  set. Its classes are adjusted to `hidden lg:block` (instead of the current
  mobile-toggle-driven `openIndex === index ? "block" : "hidden"`), since
  this item has no mobile toggle wired — it simply never renders below the
  `lg:` breakpoint.
- Items with `submenu` and no `path` (none currently exist in `menuData`,
  but the pattern is preserved) keep behaving exactly as before — no
  regression to that branch's mobile click-to-toggle behavior.

## Non-goals

- No mobile dropdown/toggle for "Services" — tap still navigates directly.
- No new pages for individual services — all dropdown links point at the
  existing `#features` anchor.
- No changes to any other nav item, to the Features section itself, or to
  `menuData` entries other than "Services".

## Testing / Verification

- `npx tsc --noEmit` and `npm run build` must pass.
- Manual check in a running dev server (desktop viewport): hovering
  "Services" reveals the 4-item dropdown; clicking "Services" itself still
  scrolls to the Services section; clicking a dropdown item also scrolls to
  the Services section. At a mobile viewport width, "Services" behaves
  exactly as it did before this change (direct navigation, no dropdown).
