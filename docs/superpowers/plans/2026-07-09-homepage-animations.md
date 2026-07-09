# Homepage Animations Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add subtle, professional scroll/text/card entrance animations across every section of the `startup-nextjs` homepage using Framer Motion, replaying each time a section re-enters the viewport.

**Architecture:** Two reusable client-only primitives (`FadeIn` for single elements, `StaggerGrid`/`StaggerItem` for card grids) live in `src/components/Common/Motion.tsx`. Every homepage section component imports these and wraps its existing headings, images, CTAs, and mapped card lists — no bespoke per-section animation logic, no changes to existing business logic (count-up numbers, progress bars, pricing toggle).

**Tech Stack:** Next.js 16, React 19, TypeScript, Tailwind CSS 4, `framer-motion` (new dependency).

## Global Constraints

- Style: subtle & professional — opacity + ~24px slide for `FadeIn`, opacity + 16px slide + 0.96→1 scale for `StaggerItem`. Duration 0.5–0.6s. Ease curve `[0.22, 1, 0.36, 1]`. No bounce, no rotation, no large scale.
- Replay behavior: every animation uses `whileInView` with `viewport={{ once: false, ... }}` — sections re-animate every time they re-enter the viewport, not just the first time.
- Do not modify: `CountUpNumber` logic in StatsStrip, the progress-bar `IntersectionObserver` logic in OurValue, or the `isMonthly` toggle logic in Pricing. These are wrapped for entrance animation only.
- Do not add any dependency other than `framer-motion`.
- This repo has no test runner configured (no Jest/Vitest in `package.json`) — verification for each task is `npm run lint` plus a manual visual check in the browser (`npm run dev`), not automated tests.

---

### Task 1: Install Framer Motion and create animation primitives

**Files:**
- Modify: `startup-nextjs/package.json` (via `npm install`)
- Create: `startup-nextjs/src/components/Common/Motion.tsx`

**Interfaces:**
- Produces: `FadeIn` component — props `{ children: ReactNode; direction?: "up" | "left" | "right" | "none"; delay?: number; className?: string; style?: CSSProperties }`, default `direction="up"`, default `delay=0`.
- Produces: `StaggerGrid` component — props `{ children: ReactNode; className?: string }`. Must be the parent of one or more `StaggerItem`s; provides `staggerChildren` timing via Framer Motion variants.
- Produces: `StaggerItem` component — props `{ children: ReactNode; className?: string }`. Must be used only inside a `StaggerGrid` (relies on inherited variants context).

- [ ] **Step 1: Install the dependency**

Run: `cd startup-nextjs && npm install framer-motion`
Expected: `package.json` and `package-lock.json` gain a `framer-motion` entry; command exits 0.

- [ ] **Step 2: Create the primitives file**

Create `startup-nextjs/src/components/Common/Motion.tsx`:

```tsx
"use client";

import { motion, type Variants } from "framer-motion";
import type { CSSProperties, ReactNode } from "react";

const EASE = [0.22, 1, 0.36, 1] as const;

const directionOffset: Record<
  "up" | "left" | "right" | "none",
  { x: number; y: number }
> = {
  up: { x: 0, y: 24 },
  left: { x: -24, y: 0 },
  right: { x: 24, y: 0 },
  none: { x: 0, y: 0 },
};

type FadeInProps = {
  children: ReactNode;
  direction?: "up" | "left" | "right" | "none";
  delay?: number;
  className?: string;
  style?: CSSProperties;
};

export const FadeIn = ({
  children,
  direction = "up",
  delay = 0,
  className,
  style,
}: FadeInProps) => {
  const offset = directionOffset[direction];

  return (
    <motion.div
      className={className}
      style={style}
      initial={{ opacity: 0, x: offset.x, y: offset.y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{ duration: 0.6, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
};

const staggerContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const staggerItemVariants: Variants = {
  hidden: { opacity: 0, y: 16, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: EASE },
  },
};

type StaggerContainerProps = {
  children: ReactNode;
  className?: string;
};

export const StaggerGrid = ({ children, className }: StaggerContainerProps) => (
  <motion.div
    className={className}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: false, amount: 0.15 }}
    variants={staggerContainerVariants}
  >
    {children}
  </motion.div>
);

export const StaggerItem = ({ children, className }: StaggerContainerProps) => (
  <motion.div className={className} variants={staggerItemVariants}>
    {children}
  </motion.div>
);
```

- [ ] **Step 3: Verify it compiles**

Run: `cd startup-nextjs && npm run lint`
Expected: no errors related to `Motion.tsx`.

- [ ] **Step 4: Commit**

```bash
git add startup-nextjs/package.json startup-nextjs/package-lock.json startup-nextjs/src/components/Common/Motion.tsx
git commit -m "Add framer-motion and reusable FadeIn/StaggerGrid animation primitives"
```

---

### Task 2: Animate the shared SectionTitle heading

`SectionTitle` is reused by Features, Testimonials, StatsGallery, Pricing, and Blog — animating it once covers all five section headings.

**Files:**
- Modify: `startup-nextjs/src/components/Common/SectionTitle.tsx`

**Interfaces:**
- Consumes: `FadeIn` from `./Motion` (Task 1).
- Produces: no change to `SectionTitle`'s public props; visual behavior only.

- [ ] **Step 1: Replace the file content**

Replace the full contents of `startup-nextjs/src/components/Common/SectionTitle.tsx` with:

```tsx
"use client";

import { FadeIn } from "./Motion";

const SectionTitle = ({
  title,
  paragraph,
  width = "570px",
  center,
  mb = "100px",
}: {
  title: string;
  paragraph: string;
  width?: string;
  center?: boolean;
  mb?: string;
}) => {
  return (
    <>
      <FadeIn
        className={`w-full ${center ? "mx-auto text-center" : ""}`}
        style={{ maxWidth: width, marginBottom: mb }}
      >
        <h2 className="mb-4 text-3xl font-bold leading-tight! text-black dark:text-white sm:text-4xl md:text-[45px]">
          {title}
        </h2>
        <p className="text-base leading-relaxed! text-body-color md:text-lg">
          {paragraph}
        </p>
      </FadeIn>
    </>
  );
};

export default SectionTitle;
```

- [ ] **Step 2: Verify**

Run: `cd startup-nextjs && npm run lint`
Expected: no errors.

Run: `cd startup-nextjs && npm run dev`, open `http://localhost:3000`, scroll to the Features section.
Expected: "What We Deliver" heading fades + slides up into place, and replays if you scroll away and back.

- [ ] **Step 3: Commit**

```bash
git add startup-nextjs/src/components/Common/SectionTitle.tsx
git commit -m "Animate shared SectionTitle heading with FadeIn"
```

---

### Task 3: Animate the Hero section

**Files:**
- Modify: `startup-nextjs/src/components/Hero/index.tsx`

**Interfaces:**
- Consumes: `FadeIn` from `../Common/Motion`.

- [ ] **Step 1: Add `"use client"` and the import**

In `startup-nextjs/src/components/Hero/index.tsx`, replace:

```tsx
import Link from "next/link";

const Hero = () => {
```

with:

```tsx
"use client";

import Link from "next/link";
import { FadeIn } from "../Common/Motion";

const Hero = () => {
```

- [ ] **Step 2: Wrap the headline, subtext, and CTA row**

Replace:

```tsx
                <h1 className="mb-5 text-3xl leading-tight font-bold text-white sm:text-4xl sm:leading-tight md:text-5xl md:leading-tight">
                  E-commerce Growth Services for Brands Ready to Scale
                </h1>
                <p className="mb-12 text-base leading-relaxed! text-gray-100 sm:text-lg md:text-xl">
                  We help ambitious sellers grow faster on{" "}
                  <b>Amazon, Walmart, eBay</b> and <b>TikTok Shop</b> with
                  storefront strategy, product optimization, advertising, and
                  hands-on marketplace management.
                </p>
                <div className="flex flex-col items-center justify-center space-y-4 sm:flex-row sm:space-y-0 sm:space-x-4">
                  <Link
                    href="#features"
                    className="bg-primary hover:bg-primary/80 inline-flex min-w-[180px] items-center justify-center rounded-xs px-8 py-4 text-base font-semibold text-white duration-300 ease-in-out"
                  >
                    Explore Services
                  </Link>
                  <Link
                    href="#contact"
                    className="inline-flex min-w-[180px] items-center justify-center rounded-xs bg-black px-8 py-4 text-base font-semibold text-white duration-300 ease-in-out hover:bg-black/90"
                  >
                    Contact Us
                  </Link>
                </div>
```

with:

```tsx
                <FadeIn>
                  <h1 className="mb-5 text-3xl leading-tight font-bold text-white sm:text-4xl sm:leading-tight md:text-5xl md:leading-tight">
                    E-commerce Growth Services for Brands Ready to Scale
                  </h1>
                </FadeIn>
                <FadeIn delay={0.1}>
                  <p className="mb-12 text-base leading-relaxed! text-gray-100 sm:text-lg md:text-xl">
                    We help ambitious sellers grow faster on{" "}
                    <b>Amazon, Walmart, eBay</b> and <b>TikTok Shop</b> with
                    storefront strategy, product optimization, advertising, and
                    hands-on marketplace management.
                  </p>
                </FadeIn>
                <FadeIn delay={0.2}>
                  <div className="flex flex-col items-center justify-center space-y-4 sm:flex-row sm:space-y-0 sm:space-x-4">
                    <Link
                      href="#features"
                      className="bg-primary hover:bg-primary/80 inline-flex min-w-[180px] items-center justify-center rounded-xs px-8 py-4 text-base font-semibold text-white duration-300 ease-in-out"
                    >
                      Explore Services
                    </Link>
                    <Link
                      href="#contact"
                      className="inline-flex min-w-[180px] items-center justify-center rounded-xs bg-black px-8 py-4 text-base font-semibold text-white duration-300 ease-in-out hover:bg-black/90"
                    >
                      Contact Us
                    </Link>
                  </div>
                </FadeIn>
```

- [ ] **Step 3: Verify**

Run: `cd startup-nextjs && npm run lint`
Expected: no errors.

Run `npm run dev`, load the homepage.
Expected: on load, the headline fades/slides in first, then the subtext, then the CTA buttons, in quick succession.

- [ ] **Step 4: Commit**

```bash
git add startup-nextjs/src/components/Hero/index.tsx
git commit -m "Animate Hero headline, subtext, and CTAs on load"
```

---

### Task 4: Animate the AboutUsSection

**Files:**
- Modify: `startup-nextjs/src/components/About/AboutUsSection.tsx`

**Interfaces:**
- Consumes: `FadeIn`, `StaggerGrid`, `StaggerItem` from `../Common/Motion`.

- [ ] **Step 1: Replace the full file content**

Replace the full contents of `startup-nextjs/src/components/About/AboutUsSection.tsx` with:

```tsx
"use client";

import Image from "next/image";
import { BarChart3, Headphones, ArrowRight, Phone } from "lucide-react";
import { FadeIn, StaggerGrid, StaggerItem } from "../Common/Motion";

const features = [
  {
    icon: BarChart3,
    title: "Marketplace Growth",
    description:
      "Marketplace optimization, advertising, and performance strategies.",
  },
  {
    icon: Headphones,
    title: "Dedicated Support",
    description:
      "A reliable team managing your store like an extension of your business.",
  },
];

const AboutUsSection = () => {
  return (
    <section id="about-us" className="py-20 lg:py-28">
      <div className="container">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Left Side */}
          <FadeIn direction="left">
            <div className="relative">
              {/* Experience Badge */}
              <div className="absolute -top-8 -left-8 z-10 flex h-44 w-44 flex-col items-center justify-center rounded-full bg-white shadow-2xl dark:bg-slate-800">
                <span className="text-6xl font-bold text-orange-500">5+</span>

                <span className="mt-2 text-center text-xl font-semibold text-slate-900 dark:text-white">
                  Years
                </span>

                <span className="text-center text-xl font-semibold text-slate-900 dark:text-white">
                  Experience
                </span>
              </div>

              {/* Image */}
              <div className="overflow-hidden rounded-[32px] shadow-[0_25px_60px_rgba(0,0,0,0.12)]">
                <Image
                  src="/images/naecomoffice.png"
                  alt="NA E-commerce Office"
                  width={1200}
                  height={900}
                  className="h-[560px] w-full object-cover"
                />
              </div>
            </div>
          </FadeIn>

          {/* Right Side */}
          <div>
            <FadeIn direction="right">
              <span className="mb-4 inline-block text-sm font-semibold tracking-[0.3em] text-orange-500 uppercase">
                About Us
              </span>

              <h2 className="mb-5 text-4xl leading-tight font-bold text-slate-900 lg:text-[46px] dark:text-white">
                Driving <span className="text-orange-500">Growth</span>{" "}
                Through
                <br />
                Smart eCommerce
              </h2>

              <p className="mb-8 max-w-xl text-lg leading-8 text-slate-600 dark:text-gray-300">
                We help brands grow across Amazon, Walmart, eBay, TikTok
                Shop, and Shopify with marketplace management, listing
                optimization, advertising, and data-driven strategies.
              </p>
            </FadeIn>

            {/* Features */}
            <StaggerGrid className="mb-8 grid gap-5">
              {features.map((feature) => {
                const Icon = feature.icon;

                return (
                  <StaggerItem
                    key={feature.title}
                    className="flex items-start gap-4"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-100 text-orange-500 dark:bg-orange-500/10">
                      <Icon size={22} />
                    </div>

                    <div>
                      <h4 className="mb-1 font-semibold text-slate-900 dark:text-white">
                        {feature.title}
                      </h4>

                      <p className="text-sm leading-relaxed text-slate-600 dark:text-gray-400">
                        {feature.description}
                      </p>
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerGrid>

            {/* CTA */}
            <FadeIn>
              <div className="flex flex-wrap items-center gap-6">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-3 rounded-full bg-orange-500 px-7 py-3.5 font-semibold text-white transition hover:bg-orange-600"
                >
                  Learn More
                  <ArrowRight size={18} />
                </a>

                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-500 text-white">
                    <Phone size={20} />
                  </div>

                  <div>
                    <p className="text-sm text-slate-500 dark:text-gray-400">
                      Contact Us
                    </p>

                    <p className="text-lg font-bold text-slate-900 dark:text-white">
                      +92 311 7019209
                    </p>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUsSection;
```

- [ ] **Step 2: Verify**

Run: `cd startup-nextjs && npm run lint`
Expected: no errors.

Run `npm run dev`, scroll to the About section.
Expected: image slides in from the left, heading text slides in from the right, the two feature rows stagger in below, and the CTA row fades in last. Scroll away and back to confirm replay.

- [ ] **Step 3: Commit**

```bash
git add startup-nextjs/src/components/About/AboutUsSection.tsx
git commit -m "Animate AboutUsSection with FadeIn and staggered feature rows"
```

---

### Task 5: Animate the StatsStrip cards

**Files:**
- Modify: `startup-nextjs/src/components/StatsStrip/index.tsx`

**Interfaces:**
- Consumes: `StaggerGrid`, `StaggerItem` from `../Common/Motion`.
- Does not touch: `CountUpNumber`, the `IntersectionObserver`/`startCount` logic.

- [ ] **Step 1: Add the import**

Replace:

```tsx
"use client";

import { useEffect, useRef, useState } from "react";
```

with:

```tsx
"use client";

import { useEffect, useRef, useState } from "react";
import { StaggerGrid, StaggerItem } from "../Common/Motion";
```

- [ ] **Step 2: Wrap the stats grid**

Replace:

```tsx
        <div className="grid grid-cols-1 divide-y divide-white/25 text-center sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="px-6 py-5 sm:py-4">
              <div className="mb-3 text-4xl leading-none font-extrabold text-white md:text-5xl">
                <CountUpNumber
                  value={stat.value}
                  suffix={stat.suffix}
                  start={startCount}
                />
              </div>
              <p className="text-base font-semibold text-white/90 md:text-lg">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
```

with:

```tsx
        <StaggerGrid className="grid grid-cols-1 divide-y divide-white/25 text-center sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
          {stats.map((stat) => (
            <StaggerItem key={stat.label} className="px-6 py-5 sm:py-4">
              <div className="mb-3 text-4xl leading-none font-extrabold text-white md:text-5xl">
                <CountUpNumber
                  value={stat.value}
                  suffix={stat.suffix}
                  start={startCount}
                />
              </div>
              <p className="text-base font-semibold text-white/90 md:text-lg">
                {stat.label}
              </p>
            </StaggerItem>
          ))}
        </StaggerGrid>
```

- [ ] **Step 3: Verify**

Run: `cd startup-nextjs && npm run lint`
Expected: no errors.

Run `npm run dev`, scroll to the orange stats strip.
Expected: the 4 stat cards fade/slide/scale in with a slight stagger, and the numbers still count up as before (unchanged logic).

- [ ] **Step 4: Commit**

```bash
git add startup-nextjs/src/components/StatsStrip/index.tsx
git commit -m "Animate StatsStrip card entrance with StaggerGrid"
```

---

### Task 6: Animate the HowWeWork section

**Files:**
- Modify: `startup-nextjs/src/components/HowWeWork/index.tsx`

**Interfaces:**
- Consumes: `FadeIn`, `StaggerGrid`, `StaggerItem` from `../Common/Motion`.

- [ ] **Step 1: Replace the full file content**

Replace the full contents of `startup-nextjs/src/components/HowWeWork/index.tsx` with:

```tsx
"use client";

import OrangeDecor from "../Common/OrangeDecor";
import { FadeIn, StaggerGrid, StaggerItem } from "../Common/Motion";

const steps = [
  {
    number: "01",
    title: "Free Consultation",
    description:
      "We start with a no-obligation consultation to understand your business, goals, current challenges, and which platforms you're working with.",
  },
  {
    number: "02",
    title: "Business Audit",
    description:
      "We conduct a thorough audit of your existing store, accounts, listings, and performance data to identify opportunities and gaps.",
  },
  {
    number: "03",
    title: "Strategy & Setup",
    description:
      "We build a tailored strategy and implement the necessary changes, from listing optimization to full store setup or account recovery.",
  },
  {
    number: "04",
    title: "Growth & Optimization",
    description:
      "We monitor performance, run campaigns, and continuously optimize to ensure your store keeps growing with clear, transparent reporting.",
  },
];

const HowWeWork = () => {
  return (
    <section
      id="process"
      className="relative z-10 bg-white py-16 md:py-20 lg:py-24 dark:bg-[#081121]"
    >
      <div className="container">
        <FadeIn>
          <div className="mx-auto mb-14 max-w-3xl text-center md:mb-[72px]">
            <span className="mb-5 inline-flex items-center gap-3 text-sm font-bold tracking-[0.35em] text-orange-500 uppercase">
              <span className="h-2 w-2 rounded-full bg-orange-500" />
              How We Work
            </span>
            <h2 className="mb-6 text-4xl leading-tight font-extrabold text-black sm:text-5xl lg:text-6xl dark:text-white">
              Our <span className="text-orange-500">4-Step Process</span>
            </h2>
            <p className="mx-auto max-w-2xl text-lg leading-8 text-slate-600 md:text-xl dark:text-slate-400">
              A clear, structured approach from the first conversation to
              measurable growth results.
            </p>
          </div>
        </FadeIn>

        <StaggerGrid className="relative grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          <div className="absolute top-[72px] left-[12%] hidden h-px w-[76%] bg-orange-500/25 xl:block" />

          {steps.map((step) => (
            <StaggerItem
              key={step.number}
              className="relative rounded-2xl border border-gray-200 bg-white px-7 py-10 text-center shadow-[0_18px_45px_rgba(15,23,42,0.08)] dark:border-white/10 dark:bg-[#0d1a30] dark:shadow-[0_18px_45px_rgba(0,0,0,0.22)]"
            >
              <div className="relative z-10 mx-auto mb-7 flex h-16 w-16 items-center justify-center rounded-full bg-orange-500 text-2xl font-extrabold text-white shadow-[0_14px_28px_rgba(249,115,22,0.35)]">
                {step.number}
              </div>
              <h3 className="mb-5 text-xl font-bold text-black dark:text-white">
                {step.title}
              </h3>
              <p className="text-base leading-7 text-slate-600 dark:text-slate-400">
                {step.description}
              </p>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
      <OrangeDecor variant="left" />
    </section>
  );
};

export default HowWeWork;
```

- [ ] **Step 2: Verify**

Run: `cd startup-nextjs && npm run lint`
Expected: no errors.

Run `npm run dev`, scroll to "How We Work".
Expected: intro heading block fades in, then the 4 numbered step cards stagger in.

- [ ] **Step 3: Commit**

```bash
git add startup-nextjs/src/components/HowWeWork/index.tsx
git commit -m "Animate HowWeWork heading and staggered step cards"
```

---

### Task 7: Animate the Features grid

**Files:**
- Modify: `startup-nextjs/src/components/Features/index.tsx`

**Interfaces:**
- Consumes: `StaggerGrid`, `StaggerItem` from `../Common/Motion`. Heading already animates via `SectionTitle` (Task 2).

- [ ] **Step 1: Add `"use client"` and the import**

Replace:

```tsx
import Image from "next/image";
import OrangeDecor from "../Common/OrangeDecor";
import SectionTitle from "../Common/SectionTitle";
```

with:

```tsx
"use client";

import Image from "next/image";
import OrangeDecor from "../Common/OrangeDecor";
import SectionTitle from "../Common/SectionTitle";
import { StaggerGrid, StaggerItem } from "../Common/Motion";
```

- [ ] **Step 2: Wrap the services grid**

Replace:

```tsx
        <div className="mx-auto mt-12 grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className="group dark:bg-gray-dark relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-6 shadow-[0_12px_30px_rgba(0,0,0,0.06)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(249,115,22,0.16)] dark:border-gray-700"
            >
```

with:

```tsx
        <StaggerGrid className="mx-auto mt-12 grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => (
            <StaggerItem
              key={service.title}
              className="group dark:bg-gray-dark relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-6 shadow-[0_12px_30px_rgba(0,0,0,0.06)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(249,115,22,0.16)] dark:border-gray-700"
            >
```

Then replace the closing of the mapped card and the grid wrapper. Replace:

```tsx
              </div>
            </div>
          ))}
        </div>
```

(the one immediately followed by `<OrangeDecor variant="right" />`) with:

```tsx
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>
```

- [ ] **Step 3: Verify**

Run: `cd startup-nextjs && npm run lint`
Expected: no errors.

Run `npm run dev`, scroll to "What We Deliver".
Expected: heading fades in, then the 8 service cards stagger in; existing hover shimmer/lift effect still works on hover.

- [ ] **Step 4: Commit**

```bash
git add startup-nextjs/src/components/Features/index.tsx
git commit -m "Animate Features card grid with StaggerGrid"
```

---

### Task 8: Animate the OurValue section

**Files:**
- Modify: `startup-nextjs/src/components/OurValue/index.tsx`

**Interfaces:**
- Consumes: `FadeIn`, `StaggerGrid`, `StaggerItem` from `../Common/Motion`.
- Does not touch: the `sectionRef`/`IntersectionObserver`/`animateBars` progress-bar-fill logic.

- [ ] **Step 1: Replace the full file content**

Replace the full contents of `startup-nextjs/src/components/OurValue/index.tsx` with:

```tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import OrangeDecor from "../Common/OrangeDecor";
import { FadeIn, StaggerGrid, StaggerItem } from "../Common/Motion";

const skills = [
  {
    title: "Amazon Management",
    label: "Amazon Management",
    percent: 97,
  },
  {
    title: "Walmart Management",
    label: "Walmart Management",
    percent: 92,
  },
  {
    title: "eBay Management",
    label: "eBay Management",
    percent: 97,
  },
  {
    title: "Shopify Management",
    label: "Shopify Management",
    percent: 92,
  },
  {
    title: "TikTok Shop Management",
    label: "TikTok Shop Management",
    percent: 89,
  },
  {
    title: "E-Commerce Management",
    label: "E-commerce Management",
    percent: 99,
  },
];

const OurValue = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [animateBars, setAnimateBars] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimateBars(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-gray-50 py-16 md:py-20 lg:py-24 dark:bg-gray-950"
    >
      <div className="absolute inset-0 opacity-45 dark:opacity-10">
        <div className="absolute top-0 left-0 h-full w-full bg-[linear-gradient(125deg,transparent_0%,transparent_28%,rgba(255,255,255,0.85)_28.2%,transparent_28.8%,transparent_100%),linear-gradient(36deg,transparent_0%,transparent_42%,rgba(255,255,255,0.85)_42.2%,transparent_42.8%,transparent_100%),radial-gradient(circle_at_8%_8%,rgba(249,115,22,0.22)_0_10px,transparent_11px),radial-gradient(circle_at_34%_24%,rgba(249,115,22,0.14)_0_8px,transparent_9px),radial-gradient(circle_at_44%_78%,rgba(249,115,22,0.18)_0_11px,transparent_12px)]" />
      </div>

      <div className="relative z-10 container">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_0.95fr] xl:gap-16">
          <div>
            <FadeIn>
              <span className="mb-7 block text-sm font-semibold tracking-[0.28em] text-orange-500 uppercase">
                Our Value
              </span>

              <h2 className="mb-8 max-w-3xl text-4xl leading-tight font-extrabold text-black sm:text-5xl dark:text-white">
                We provide smart eCommerce solutions tailored to your
                business.
              </h2>

              <p className="mb-10 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
                Our goal is to help brands grow online, boost sales, and
                deliver seamless experiences for every customer.
              </p>
            </FadeIn>

            <StaggerGrid className="max-w-2xl space-y-6">
              {skills.map((skill) => (
                <StaggerItem key={skill.title}>
                  <div className="mb-2 text-lg font-semibold text-black dark:text-white">
                    {skill.title}
                  </div>
                  <div className="h-5 overflow-hidden rounded-full bg-slate-300/70 dark:bg-slate-700">
                    <div
                      className="flex h-full items-center justify-between rounded-full bg-orange-500 px-4 text-sm font-bold text-white transition-[width] duration-[1400ms] ease-out"
                      style={{
                        width: animateBars ? `${skill.percent}%` : "0%",
                      }}
                    >
                      <span className="truncate">{skill.label}</span>
                      <span className="pl-3">{skill.percent}%</span>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGrid>

            <FadeIn>
              <Link
                href="/contact"
                className="mt-8 inline-flex rounded-full bg-orange-500 px-8 py-3.5 font-semibold text-white transition hover:bg-orange-600"
              >
                Meet Our Team
              </Link>
            </FadeIn>
          </div>

          <FadeIn direction="right">
            <div className="overflow-hidden rounded-[28px] shadow-[0_24px_70px_rgba(15,23,42,0.18)]">
              <Image
                src="/images/video/stat.jpg"
                alt="Team planning eCommerce growth strategy"
                width={1000}
                height={650}
                className="h-[420px] w-full object-cover sm:h-[520px] lg:h-[600px]"
              />
            </div>
          </FadeIn>
        </div>
      </div>
      <OrangeDecor variant="right" />
    </section>
  );
};

export default OurValue;
```

- [ ] **Step 2: Verify**

Run: `cd startup-nextjs && npm run lint`
Expected: no errors.

Run `npm run dev`, scroll to "Our Value".
Expected: heading/paragraph fade in, skill rows stagger in, image slides in from the right, progress bars still fill exactly as before (unchanged logic).

- [ ] **Step 3: Commit**

```bash
git add startup-nextjs/src/components/OurValue/index.tsx
git commit -m "Animate OurValue heading, skill rows, and image"
```

---

### Task 9: Animate the Testimonials grid

**Files:**
- Modify: `startup-nextjs/src/components/Testimonials/index.tsx`

**Interfaces:**
- Consumes: `StaggerGrid`, `StaggerItem` from `../Common/Motion`. Heading already animates via `SectionTitle` (Task 2).

- [ ] **Step 1: Add `"use client"` and the import**

Replace:

```tsx
import { Testimonial } from "@/types/testimonial";
import SectionTitle from "../Common/SectionTitle";
import SingleTestimonial from "./SingleTestimonial";
```

with:

```tsx
"use client";

import { Testimonial } from "@/types/testimonial";
import SectionTitle from "../Common/SectionTitle";
import SingleTestimonial from "./SingleTestimonial";
import { StaggerGrid, StaggerItem } from "../Common/Motion";
```

- [ ] **Step 2: Wrap the testimonial grid**

Replace:

```tsx
        <div className="grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {testimonialData.map((testimonial) => (
            <SingleTestimonial key={testimonial.id} testimonial={testimonial} />
          ))}
        </div>
```

with:

```tsx
        <StaggerGrid className="grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {testimonialData.map((testimonial) => (
            <StaggerItem key={testimonial.id}>
              <SingleTestimonial testimonial={testimonial} />
            </StaggerItem>
          ))}
        </StaggerGrid>
```

- [ ] **Step 3: Verify**

Run: `cd startup-nextjs && npm run lint`
Expected: no errors.

Run `npm run dev`, scroll to "What Our Clients Say".
Expected: the 3 testimonial cards stagger in together with the heading.

- [ ] **Step 4: Commit**

```bash
git add startup-nextjs/src/components/Testimonials/index.tsx
git commit -m "Animate Testimonials card grid with StaggerGrid"
```

---

### Task 10: Animate the StatsGallery cards

**Files:**
- Modify: `startup-nextjs/src/components/StatsGallery/index.tsx`

**Interfaces:**
- Consumes: `StaggerGrid`, `StaggerItem` from `../Common/Motion`. Heading already animates via `SectionTitle` (Task 2).

- [ ] **Step 1: Add `"use client"` and the import**

Replace:

```tsx
import OrangeDecor from "../Common/OrangeDecor";
import SectionTitle from "../Common/SectionTitle";
```

with:

```tsx
"use client";

import OrangeDecor from "../Common/OrangeDecor";
import SectionTitle from "../Common/SectionTitle";
import { StaggerGrid, StaggerItem } from "../Common/Motion";
```

- [ ] **Step 2: Wrap the stat cards grid**

Replace:

```tsx
        <div className="grid gap-6 md:grid-cols-3">
          {statCards.map((card, index) => (
            <div
              key={card}
              className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-dashed border-orange-300 bg-orange-50/70 p-6 shadow-[0_14px_35px_rgba(15,23,42,0.06)] transition hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(249,115,22,0.14)] dark:border-orange-500/30 dark:bg-orange-500/10"
            >
```

with:

```tsx
        <StaggerGrid className="grid gap-6 md:grid-cols-3">
          {statCards.map((card, index) => (
            <StaggerItem
              key={card}
              className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-dashed border-orange-300 bg-orange-50/70 p-6 shadow-[0_14px_35px_rgba(15,23,42,0.06)] transition hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(249,115,22,0.14)] dark:border-orange-500/30 dark:bg-orange-500/10"
            >
```

Then replace the closing:

```tsx
            </div>
          ))}
        </div>
```

(the one immediately followed by `<OrangeDecor variant="both" />`) with:

```tsx
            </StaggerItem>
          ))}
        </StaggerGrid>
```

- [ ] **Step 3: Verify**

Run: `cd startup-nextjs && npm run lint`
Expected: no errors.

Run `npm run dev`, scroll to "See Our Stats".
Expected: the 3 cards stagger in with the heading.

- [ ] **Step 4: Commit**

```bash
git add startup-nextjs/src/components/StatsGallery/index.tsx
git commit -m "Animate StatsGallery card grid with StaggerGrid"
```

---

### Task 11: Animate the Pricing cards

**Files:**
- Modify: `startup-nextjs/src/components/Pricing/index.tsx`

**Interfaces:**
- Consumes: `StaggerGrid`, `StaggerItem` from `../Common/Motion`. Heading already animates via `SectionTitle` (Task 2). Does not touch the `isMonthly` toggle state/logic.

- [ ] **Step 1: Add the import**

Replace:

```tsx
"use client";
import { useState } from "react";
import SectionTitle from "../Common/SectionTitle";
import OfferList from "./OfferList";
import PricingBox from "./PricingBox";
```

with:

```tsx
"use client";
import { useState } from "react";
import SectionTitle from "../Common/SectionTitle";
import OfferList from "./OfferList";
import PricingBox from "./PricingBox";
import { StaggerGrid, StaggerItem } from "../Common/Motion";
```

- [ ] **Step 2: Wrap the pricing grid and each box**

Replace:

```tsx
        <div className="grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          <PricingBox
            packageName="Launch"
            price={isMonthly ? "499" : "4990"}
            duration={isMonthly ? "mo" : "yr"}
            subtitle="Perfect for new sellers building a strong marketplace foundation."
          >
            <OfferList text="Storefront setup and branding" status="active" />
            <OfferList text="Product listing optimization" status="active" />
            <OfferList text="Basic ad campaign support" status="active" />
            <OfferList text="Email support" status="active" />
            <OfferList text="Monthly performance review" status="inactive" />
            <OfferList text="Priority account management" status="inactive" />
          </PricingBox>
          <PricingBox
            packageName="Growth"
            price={isMonthly ? "1499" : "14990"}
            duration={isMonthly ? "mo" : "yr"}
            subtitle="For sellers ready to scale traffic, sales, and repeat revenue."
          >
            <OfferList
              text="Unlimited marketplace optimization"
              status="active"
            />
            <OfferList text="Advanced PPC and retargeting" status="active" />
            <OfferList text="Inventory and listing strategy" status="active" />
            <OfferList text="Priority support" status="active" />
            <OfferList text="Weekly performance reporting" status="active" />
            <OfferList text="Growth roadmap planning" status="inactive" />
          </PricingBox>
          <PricingBox
            packageName="Scale"
            price={isMonthly ? "2999" : "29990"}
            duration={isMonthly ? "mo" : "yr"}
            subtitle="Full-service support for established brands expanding across channels."
          >
            <OfferList text="Multi-channel growth strategy" status="active" />
            <OfferList text="Dedicated account management" status="active" />
            <OfferList
              text="Advanced advertising and retargeting"
              status="active"
            />
            <OfferList text="Priority support" status="active" />
            <OfferList text="Weekly reporting and insights" status="active" />
            <OfferList text="Revenue growth planning" status="active" />
          </PricingBox>
        </div>
```

with:

```tsx
        <StaggerGrid className="grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          <StaggerItem>
            <PricingBox
              packageName="Launch"
              price={isMonthly ? "499" : "4990"}
              duration={isMonthly ? "mo" : "yr"}
              subtitle="Perfect for new sellers building a strong marketplace foundation."
            >
              <OfferList text="Storefront setup and branding" status="active" />
              <OfferList text="Product listing optimization" status="active" />
              <OfferList text="Basic ad campaign support" status="active" />
              <OfferList text="Email support" status="active" />
              <OfferList text="Monthly performance review" status="inactive" />
              <OfferList text="Priority account management" status="inactive" />
            </PricingBox>
          </StaggerItem>
          <StaggerItem>
            <PricingBox
              packageName="Growth"
              price={isMonthly ? "1499" : "14990"}
              duration={isMonthly ? "mo" : "yr"}
              subtitle="For sellers ready to scale traffic, sales, and repeat revenue."
            >
              <OfferList
                text="Unlimited marketplace optimization"
                status="active"
              />
              <OfferList text="Advanced PPC and retargeting" status="active" />
              <OfferList text="Inventory and listing strategy" status="active" />
              <OfferList text="Priority support" status="active" />
              <OfferList text="Weekly performance reporting" status="active" />
              <OfferList text="Growth roadmap planning" status="inactive" />
            </PricingBox>
          </StaggerItem>
          <StaggerItem>
            <PricingBox
              packageName="Scale"
              price={isMonthly ? "2999" : "29990"}
              duration={isMonthly ? "mo" : "yr"}
              subtitle="Full-service support for established brands expanding across channels."
            >
              <OfferList text="Multi-channel growth strategy" status="active" />
              <OfferList text="Dedicated account management" status="active" />
              <OfferList
                text="Advanced advertising and retargeting"
                status="active"
              />
              <OfferList text="Priority support" status="active" />
              <OfferList text="Weekly reporting and insights" status="active" />
              <OfferList text="Revenue growth planning" status="active" />
            </PricingBox>
          </StaggerItem>
        </StaggerGrid>
```

- [ ] **Step 3: Verify**

Run: `cd startup-nextjs && npm run lint`
Expected: no errors.

Run `npm run dev`, scroll to "Flexible Service Plans".
Expected: the 3 pricing cards stagger in; the Monthly/Yearly toggle still works exactly as before.

- [ ] **Step 4: Commit**

```bash
git add startup-nextjs/src/components/Pricing/index.tsx
git commit -m "Animate Pricing card grid with StaggerGrid"
```

---

### Task 12: Animate the Blog/Courses grid

**Files:**
- Modify: `startup-nextjs/src/components/Blog/index.tsx`

**Interfaces:**
- Consumes: `StaggerGrid`, `StaggerItem` from `../Common/Motion`. Heading already animates via `SectionTitle` (Task 2).

- [ ] **Step 1: Replace the full file content**

Replace the full contents of `startup-nextjs/src/components/Blog/index.tsx` with:

```tsx
"use client";

import SectionTitle from "../Common/SectionTitle";
import SingleBlog from "./SingleBlog";
import blogData from "./blogData";
import { StaggerGrid, StaggerItem } from "../Common/Motion";

const Courses = () => {
  return (
    <section
      id="courses"
      className="bg-gray-light dark:bg-bg-color-dark py-16 md:py-20 lg:py-28"
    >
      <div className="container">
        <SectionTitle
          title="Our Latest Courses"
          paragraph="There are many variations of passages of Lorem Ipsum available but the majority have suffered alteration in some form."
          center
        />

        <StaggerGrid className="grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2 md:gap-x-6 lg:gap-x-8 xl:grid-cols-3">
          {blogData.map((blog) => (
            <StaggerItem key={blog.id} className="w-full">
              <SingleBlog blog={blog} />
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
};

export default Courses;
```

- [ ] **Step 2: Verify**

Run: `cd startup-nextjs && npm run lint`
Expected: no errors.

Run `npm run dev`, scroll to "Our Latest Courses".
Expected: the blog cards stagger in with the heading.

- [ ] **Step 3: Commit**

```bash
git add startup-nextjs/src/components/Blog/index.tsx
git commit -m "Animate Blog/Courses card grid with StaggerGrid"
```

---

### Task 13: Full homepage verification

**Files:** none (verification only)

- [ ] **Step 1: Lint and build**

Run: `cd startup-nextjs && npm run lint`
Expected: no errors.

Run: `cd startup-nextjs && npm run build`
Expected: build completes successfully with no type errors.

- [ ] **Step 2: Manual walkthrough**

Run: `cd startup-nextjs && npm run dev`, open `http://localhost:3000` in a browser.

Scroll from top to bottom through Hero → AboutUsSection → StatsStrip → HowWeWork → Features → OurValue → Testimonials → StatsGallery → Pricing → Courses, then scroll back up.

Expected:
- Every heading, image, and card grid animates in the first time it enters view.
- Scrolling a section back into view (down then up then down again) replays its animation.
- No layout shift, no overlapping/clipped content, no console errors.
- Existing interactive behavior still works: StatsStrip numbers count up, OurValue progress bars fill, Pricing Monthly/Yearly toggle switches prices.
- Check both light and dark mode (the site's theme toggle) — animations look correct in both.

- [ ] **Step 3: Commit (only if Step 1 or 2 required fixes)**

If no fixes were needed, skip this step — Task 12's commit is the final commit. If fixes were made during verification:

```bash
git add -A
git commit -m "Fix issues found during homepage animation verification"
```
