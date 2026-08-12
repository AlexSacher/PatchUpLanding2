# CLAUDE.md

Guidance for Claude Code (and any agent) working in this repo.

## What this repo is

`patchuplanding` is the **marketing landing page for PatchUp**, a teacher-first
whole-class SEL + intercultural-communication platform for K-12 classrooms. Product
facts live in `product.md`, brand/design facts live in `design.md` — read both before
writing copy or UI. The actual PatchUp product app (student/teacher-facing) is a
separate repo and runs on `localhost:5173` — don't assume routes or data here connect
to it.

Stack: React 19 + Vite + Tailwind v4 + shadcn (`style: base-luma`, `baseColor: neutral`)
+ react-router-dom. See `components.json` for the shadcn config and registries.

## Design & component consistency (read before building any new UI)

When adding a new feature, section, or page, **match the existing application** — do
not introduce a new visual language for it.

- **Reuse, don't reinvent.** Before writing new CSS/classes for spacing, type scale,
  radii, shadows, or color, check `src/index.css` (the `@theme` tokens and `:root`
  CSS variables) and how existing components use them. Use the existing Tailwind
  tokens (`--radius-*`, `--color-primary`, etc.) and existing spacing/type scale
  patterns already used across `src/components/**` rather than picking new values.
- **Follow existing layout conventions.** Section wrapper padding, container
  max-widths, heading/eyebrow patterns, and card treatments already exist in
  components like `src/components/features-library.tsx`, `src/components/pricing-two.tsx`,
  and `src/components/contact-eight.tsx`. New sections should follow the same shape
  unless there's a strict functional reason not to.
- **shadcn components first.** Before building a custom UI primitive, check
  `src/components/ui/` for an existing component that fits. If nothing fits, install
  the missing shadcn/registry component (`npx shadcn add ...`) rather than
  hand-rolling one — and pick variants/styling so it matches this app's existing
  look (rounded, soft-shadow, PatchUp-blue-accented), not the shadcn default look.
- **New tokens/values are a last resort.** Only introduce a new spacing value, color,
  font size, or one-off component style when the existing scale genuinely can't
  express what's needed — and prefer extending the shared tokens in `src/index.css`
  over a local one-off value.
- **Pages** live in `src/pages/`, follow the pattern in `src/pages/contact-page.tsx`
  (`<HeroHeader />` + `<main>` + `<FooterSection />`), and are wired into
  `src/App.tsx`'s `<Routes>`.

## Copy

See `product.md` for what PatchUp is/isn't (teacher-first, SEL + intercultural
communication as co-equal pillars, Lessons/Activities/Check-ins, no "surveys", data is
a minor supporting feature). Do not mirror the old getpatchup.ca copy — write fresh,
engaging, teacher-to-teacher copy.
