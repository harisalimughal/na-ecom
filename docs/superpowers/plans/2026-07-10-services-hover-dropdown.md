# Services Nav Hover Dropdown Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a desktop hover dropdown under the "Services" header nav item listing the first 4 services, without changing its existing click-to-`#features` behavior.

**Architecture:** Add a `submenu` array to the "Services" entry in `menuData.tsx`. Loosen Header's per-item render logic so a `Link` item (has `path`) can also render the existing submenu `<div>` (currently only reachable by items with no `path`) when it also has a `submenu`, plus a chevron icon as a visual hint.

**Tech Stack:** Next.js 16, React 19, TypeScript, Tailwind CSS 4. No new dependency.

## Global Constraints

- Clicking "Services" still scrolls to `#features` — the dropdown is additive, not a replacement.
- All 4 dropdown items link to `#features` (no per-service pages exist).
- Desktop only (`lg:` breakpoint and up) — no mobile toggle is wired for this item; on mobile "Services" keeps navigating directly on tap, unchanged.
- No changes to any other nav item or to the Features section.
- `npx tsc --noEmit` and `npm run build` must pass after every task.

---

### Task 1: Add the submenu data to "Services"

**Files:**
- Modify: `startup-nextjs/src/components/Header/menuData.tsx`

**Interfaces:**
- Produces: the "Services" entry (`id: 3`) in the exported `menuData` array now has a `submenu: Menu[]` field. No other entry changes. The `Menu` type (`src/types/menu.ts`) already declares `path?` and `submenu?` as independently optional — no type changes needed.

- [ ] **Step 1: Replace the full file content**

Replace the full contents of `startup-nextjs/src/components/Header/menuData.tsx` with:

```tsx
import { Menu } from "@/types/menu";

const menuData: Menu[] = [
  {
    id: 1,
    title: "Home",
    path: "#home",
    newTab: false,
  },
  {
    id: 2,
    title: "About",
    path: "#about-us",
    newTab: false,
  },
  {
    id: 3,
    title: "Services",
    path: "#features",
    newTab: false,
    submenu: [
      {
        id: 31,
        title: "Amazon Store Management",
        path: "#features",
        newTab: false,
      },
      {
        id: 32,
        title: "Walmart Store Management",
        path: "#features",
        newTab: false,
      },
      {
        id: 33,
        title: "TikTok Shop Management",
        path: "#features",
        newTab: false,
      },
      {
        id: 34,
        title: "eBay Store Management",
        path: "#features",
        newTab: false,
      },
    ],
  },
  {
    id: 4,
    title: "Process",
    path: "#process",
    newTab: false,
  },
  {
    id: 5,
    title: "Reviews",
    path: "#reviews",
    newTab: false,
  },
  {
    id: 6,
    title: "Pricing",
    path: "#pricing",
    newTab: false,
  },
];
export default menuData;
```

- [ ] **Step 2: Verify**

Run: `cd startup-nextjs && npx tsc --noEmit`
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add src/components/Header/menuData.tsx
git commit -m "Add first-4-services submenu data to the Services nav item"
```

---

### Task 2: Render the dropdown for items that have both a path and a submenu

**Files:**
- Modify: `startup-nextjs/src/components/Header/index.tsx`

**Interfaces:**
- Consumes: `menuData` (Task 1) — specifically that "Services" now has both `path` and `submenu`.

- [ ] **Step 1: Replace the nav item rendering block**

In `startup-nextjs/src/components/Header/index.tsx`, replace:

```tsx
                  <ul className="block lg:flex lg:items-center lg:justify-center lg:gap-6">
                    {menuData.map((menuItem, index) => (
                      <li key={index} className="group relative">
                        {menuItem.path ? (
                          <Link
                            href={menuItem.path}
                            className={`flex py-2 text-base lg:mr-0 lg:inline-flex lg:px-0 lg:py-4 text-dark hover:text-primary dark:text-white/70 dark:hover:text-white ${
                              sticky
                                ? ""
                                : "lg:text-white lg:hover:text-primary lg:dark:text-white lg:dark:hover:text-primary"
                            }`}
                          >
                            {menuItem.title}
                          </Link>
                        ) : (
                          <>
                            <p
                              onClick={() => handleSubmenu(index)}
                              className="text-dark group-hover:text-primary flex cursor-pointer items-center justify-between py-2 text-base lg:mr-0 lg:inline-flex lg:px-0 lg:py-4 dark:text-white/70 dark:group-hover:text-white"
                            >
                              {menuItem.title}
                              <span className="pl-3">
                                <svg width="25" height="24" viewBox="0 0 25 24">
                                  <path
                                    fillRule="evenodd"
                                    clipRule="evenodd"
                                    d="M6.29289 8.8427C6.68342 8.45217 7.31658 8.45217 7.70711 8.8427L12 13.1356L16.2929 8.8427C16.6834 8.45217 17.3166 8.45217 17.7071 8.8427C18.0976 9.23322 18.0976 9.86639 17.7071 10.2569L12 15.964L6.29289 10.2569C5.90237 9.86639 5.90237 9.23322 6.29289 8.8427Z"
                                    fill="currentColor"
                                  />
                                </svg>
                              </span>
                            </p>
                            <div
                              className={`submenu dark:bg-dark relative top-full left-0 rounded-sm bg-white transition-[top] duration-300 group-hover:opacity-100 lg:invisible lg:absolute lg:top-[110%] lg:block lg:w-[250px] lg:p-4 lg:opacity-0 lg:shadow-lg lg:group-hover:visible lg:group-hover:top-full ${
                                openIndex === index ? "block" : "hidden"
                              }`}
                            >
                              {menuItem.submenu.map((submenuItem, index) => (
                                <Link
                                  href={submenuItem.path}
                                  key={index}
                                  className="text-dark hover:text-primary block rounded-sm py-2.5 text-sm lg:px-3 dark:text-white/70 dark:hover:text-white"
                                >
                                  {submenuItem.title}
                                </Link>
                              ))}
                            </div>
                          </>
                        )}
                      </li>
                    ))}
                  </ul>
```

with:

```tsx
                  <ul className="block lg:flex lg:items-center lg:justify-center lg:gap-6">
                    {menuData.map((menuItem, index) => (
                      <li key={index} className="group relative">
                        {menuItem.path ? (
                          <Link
                            href={menuItem.path}
                            className={`flex items-center py-2 text-base lg:mr-0 lg:inline-flex lg:px-0 lg:py-4 text-dark hover:text-primary dark:text-white/70 dark:hover:text-white ${
                              sticky
                                ? ""
                                : "lg:text-white lg:hover:text-primary lg:dark:text-white lg:dark:hover:text-primary"
                            }`}
                          >
                            {menuItem.title}
                            {menuItem.submenu && (
                              <span className="pl-3">
                                <svg
                                  width="25"
                                  height="24"
                                  viewBox="0 0 25 24"
                                >
                                  <path
                                    fillRule="evenodd"
                                    clipRule="evenodd"
                                    d="M6.29289 8.8427C6.68342 8.45217 7.31658 8.45217 7.70711 8.8427L12 13.1356L16.2929 8.8427C16.6834 8.45217 17.3166 8.45217 17.7071 8.8427C18.0976 9.23322 18.0976 9.86639 17.7071 10.2569L12 15.964L6.29289 10.2569C5.90237 9.86639 5.90237 9.23322 6.29289 8.8427Z"
                                    fill="currentColor"
                                  />
                                </svg>
                              </span>
                            )}
                          </Link>
                        ) : (
                          <p
                            onClick={() => handleSubmenu(index)}
                            className="text-dark group-hover:text-primary flex cursor-pointer items-center justify-between py-2 text-base lg:mr-0 lg:inline-flex lg:px-0 lg:py-4 dark:text-white/70 dark:group-hover:text-white"
                          >
                            {menuItem.title}
                            <span className="pl-3">
                              <svg width="25" height="24" viewBox="0 0 25 24">
                                <path
                                  fillRule="evenodd"
                                  clipRule="evenodd"
                                  d="M6.29289 8.8427C6.68342 8.45217 7.31658 8.45217 7.70711 8.8427L12 13.1356L16.2929 8.8427C16.6834 8.45217 17.3166 8.45217 17.7071 8.8427C18.0976 9.23322 18.0976 9.86639 17.7071 10.2569L12 15.964L6.29289 10.2569C5.90237 9.86639 5.90237 9.23322 6.29289 8.8427Z"
                                  fill="currentColor"
                                />
                              </svg>
                            </span>
                          </p>
                        )}
                        {menuItem.submenu && (
                          <div
                            className={`submenu dark:bg-dark rounded-sm bg-white shadow-lg lg:invisible lg:absolute lg:top-[110%] lg:left-0 lg:block lg:w-[250px] lg:p-4 lg:opacity-0 lg:transition-[top] lg:duration-300 lg:group-hover:visible lg:group-hover:top-full lg:group-hover:opacity-100 ${
                              menuItem.path
                                ? "hidden"
                                : `relative top-full left-0 transition-[top] duration-300 group-hover:opacity-100 ${
                                    openIndex === index ? "block" : "hidden"
                                  }`
                            }`}
                          >
                            {menuItem.submenu.map((submenuItem, subIndex) => (
                              <Link
                                href={submenuItem.path}
                                key={subIndex}
                                className="text-dark hover:text-primary block rounded-sm py-2.5 text-sm lg:px-3 dark:text-white/70 dark:hover:text-white"
                              >
                                {submenuItem.title}
                              </Link>
                            ))}
                          </div>
                        )}
                      </li>
                    ))}
                  </ul>
```

What changed and why:
- The submenu `<div>` moved out from being nested only inside the "no path" branch, to a sibling rendered whenever `menuItem.submenu` exists — so "Services" (which has both `path` and `submenu`) gets it too.
- For items with a `path` (like "Services"), the div's mobile classes collapse to plain `hidden` (no `openIndex` toggle is wired for them — Task requirement: desktop-only, tap still navigates directly). For items with no `path` (the pre-existing pattern, currently unused by any entry but preserved for compatibility), the original mobile toggle behavior (`openIndex === index ? "block" : "hidden"`) is unchanged.
- The chevron SVG (previously only shown for "no path" items) is now also shown inside the `Link` when `menuItem.submenu` exists, so "Services" gets the same visual dropdown hint.
- Added `items-center` to the `Link` className so the label and chevron align on the same line (matches the existing `<p>` branch, which already had `items-center`).

- [ ] **Step 2: Verify**

Run: `cd startup-nextjs && npx tsc --noEmit`
Expected: no errors.

Run: `cd startup-nextjs && npm run build`
Expected: build completes successfully.

Run `npm run dev`, open the homepage at a desktop viewport width.
Expected:
- Hovering "Services" reveals a dropdown listing "Amazon Store Management", "Walmart Store Management", "TikTok Shop Management", "eBay Store Management".
- Clicking "Services" itself still scrolls to the Services (`#features`) section.
- Clicking any dropdown item also scrolls to the Services section.
- Every other nav item (Home, About, Process, Reviews, Pricing) is unaffected — no dropdown, same click behavior as before.

At a mobile viewport width (or the mobile hamburger menu open):
- "Services" behaves exactly as it did before this change — tapping it navigates directly, no dropdown appears.

- [ ] **Step 3: Commit**

```bash
git add src/components/Header/index.tsx
git commit -m "Render Services hover dropdown for nav items with both path and submenu"
```

---

### Task 3: Full verification

**Files:** none (verification only)

- [ ] **Step 1: Type-check and build**

Run: `cd startup-nextjs && npx tsc --noEmit`
Expected: no errors.

Run: `cd startup-nextjs && npm run build`
Expected: build completes successfully.

- [ ] **Step 2: Manual walkthrough**

Same checks as Task 2 Step 2, plus:
- Confirm dark mode (the site's default theme) — dropdown background/text colors are legible (`dark:bg-dark`, `dark:text-white/70`, `dark:hover:text-white` are already applied by the reused submenu markup).
- Confirm the sticky header state (scroll down past 80px) — dropdown still opens correctly on hover.

- [ ] **Step 3: Commit (only if fixes were needed)**

If no fixes were needed, skip this step. Otherwise:

```bash
git add -A
git commit -m "Fix issues found during Services dropdown verification"
```
