# Blog Section Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a `/blog` section (index + individual post pages) to the PatchUp landing page, laid out like teamlinkt.com/blog (hero + secondary feed, category filter tabs, main feed with "Load More", related posts on article pages) but fully on-brand with PatchUp's existing design system.

**Architecture:** Content is authored as hardcoded React components (no CMS, no MDX pipeline) — one file per post under `src/content/blog/posts/`, aggregated by an index module. Presentational pieces live under `src/components/blog/`. Two new routed pages (`src/pages/blog-index-page.tsx`, `src/pages/blog-post-page.tsx`) are wired into the existing `react-router-dom` routes in `src/App.tsx`, following the same `<HeroHeader /> + <main> + <FooterSection />` shape already used by `src/pages/contact-page.tsx`.

**Tech Stack:** React 19, Vite, Tailwind v4 (existing `@theme` tokens in `src/index.css`), shadcn (`style: base-luma`, `baseColor: neutral`), react-router-dom v7, lucide-react icons.

## Global Constraints

- This repo has **no test runner configured** (no vitest/jest in `package.json`). Verification for every task is: `npm run typecheck`, `npm run lint`, and a visual check via `npm run dev` (start it once at the top of the session and leave it running; re-check in the browser after each task). Do not add a test framework as part of this plan — out of scope.
- Follow `CLAUDE.md`: reuse existing Tailwind tokens (`--radius-*`, `--color-primary`, spacing scale already used in `src/components/**`), reuse existing shadcn components before building new primitives, and match existing section/container conventions (`mx-auto max-w-6xl px-6` page container, as used in `src/pages/contact-page.tsx` and `src/components/footer.tsx`).
- Categories are a fixed union: `"SEL" | "Intercultural Communication" | "Product" | "Classroom Tips"` — do not invent additional categories.
- Copy voice: fresh, engaging, teacher-to-teacher (see `product.md` / `design.md`). SEL and Intercultural Communication are co-equal pillars — don't let one dominate the seed content.
- Author byline for all posts: `"The PatchUp Team"`.
- Primary CTA copy is always `"Get started free"`, secondary is `"Book a demo"` — reuse `src/components/call-to-action-2.tsx` (`CallToActionTwo`) for the CTA band on both blog pages rather than writing a new one.
- All new post images are sourced from Unsplash and must be verified to actually load (see Task 2) — do not hardcode an unverified `images.unsplash.com` URL.

---

### Task 1: Blog types, badge component, and page container primitive

**Files:**
- Create: `src/components/blog/types.ts`
- Modify: `components.json` is not touched directly; run the shadcn CLI to add `src/components/ui/badge.tsx`

**Interfaces:**
- Produces: `BlogCategory` (union type), `BlogPostMeta` (interface), `BlogPost` (interface with `meta: BlogPostMeta` and `Content: () => React.JSX.Element`) — every later task imports these from `@/components/blog/types`.

- [ ] **Step 1: Install the shadcn badge component**

Run: `npx shadcn@latest add @shadcn/badge`

This adds `src/components/ui/badge.tsx` styled to match the project's `base-luma` shadcn style (already used by `button.tsx`/`card.tsx`), used for the category tag pills on post cards.

- [ ] **Step 2: Write the shared blog types**

```ts
// src/components/blog/types.ts
import type { JSX } from "react"

export type BlogCategory =
  | "SEL"
  | "Intercultural Communication"
  | "Product"
  | "Classroom Tips"

export interface BlogPostMeta {
  slug: string
  title: string
  excerpt: string
  categories: BlogCategory[]
  /** ISO date, e.g. "2026-08-05" */
  date: string
  readTime: string
  author: string
  /** Direct images.unsplash.com URL, verified to load (see Task 2). */
  image: string
  imageAlt: string
}

export interface BlogPost {
  meta: BlogPostMeta
  Content: () => JSX.Element
}
```

- [ ] **Step 3: Verify**

Run: `npm run typecheck`
Expected: passes (no consumers yet, so this just confirms the file compiles standalone).

- [ ] **Step 4: Commit**

```bash
git add src/components/blog/types.ts src/components/ui/badge.tsx components.json package.json package-lock.json
git commit -m "feat(blog): add blog post types and shadcn badge component"
```

---

### Task 2: Source and verify Unsplash images for the 6 seed posts

**Files:**
- Create: `docs/superpowers/plans/2026-08-11-blog-images.md` (scratch list of chosen URLs, kept for reference — not shipped UI)

**Interfaces:**
- Produces: 6 verified `images.unsplash.com` URLs (with `?auto=format&fit=crop&w=1200&q=80` params) + short alt text, one per post slug below, consumed by Task 3's post files.

Search Unsplash (via the `claude-in-chrome` browser tools: `mcp__claude-in-chrome__navigate` to `https://unsplash.com/s/photos/<query>`, then `mcp__claude-in-chrome__computer` screenshot + click) for each query below. For each result you pick, right-click → "Copy image address", or open the photo page and use `mcp__claude-in-chrome__read_page` to find the `images.unsplash.com/photo-...` URL. Append `?auto=format&fit=crop&w=1200&q=80` to the copied URL if it isn't already present.

| Slug | Search query | Needed for |
|---|---|---|
| `five-minute-check-ins-that-work` | `elementary classroom morning circle` | SEL post hero image |
| `belonging-when-classroom-doesnt-look-the-same` | `diverse classroom students talking` | Intercultural Communication post |
| `when-a-lesson-plan-isnt-enough` | `teacher comforting student` | SEL post |
| `new-this-term-reset-activities` | `kids breathing exercise classroom` | Product post |
| `three-ways-to-use-transition-time` | `elementary students lining up hallway` | Classroom Tips post |
| `teaching-empathy-across-difference` | `students different backgrounds classroom smiling` | Intercultural Communication post (newest/hero) |

- [ ] **Step 1: For each row, find one photo and confirm it loads**

For each query: navigate to the Unsplash search, pick a photo that's classroom/kid-appropriate (matches PatchUp's calm, kid-friendly, professional brand feel per `design.md` — no stock-photo cheese), copy its `images.unsplash.com/photo-<id>` URL, then navigate directly to the URL with the crop params appended and take a screenshot to confirm it renders (not a 404).

- [ ] **Step 2: Record the 6 verified URLs + one-line alt text each**

Write them into `docs/superpowers/plans/2026-08-11-blog-images.md` as a simple table (slug, url, alt text) — Task 3 copies these values into the post `meta.image` / `meta.imageAlt` fields.

- [ ] **Step 3: Commit**

```bash
git add docs/superpowers/plans/2026-08-11-blog-images.md
git commit -m "docs(blog): record verified Unsplash image URLs for seed posts"
```

---

### Task 3: Seed post content (6 posts) + aggregator index

**Files:**
- Create: `src/content/blog/posts/five-minute-check-ins-that-work.tsx`
- Create: `src/content/blog/posts/belonging-when-classroom-doesnt-look-the-same.tsx`
- Create: `src/content/blog/posts/when-a-lesson-plan-isnt-enough.tsx`
- Create: `src/content/blog/posts/new-this-term-reset-activities.tsx`
- Create: `src/content/blog/posts/three-ways-to-use-transition-time.tsx`
- Create: `src/content/blog/posts/teaching-empathy-across-difference.tsx`
- Create: `src/content/blog/posts/index.ts`

**Interfaces:**
- Consumes: `BlogPost`, `BlogPostMeta` from `@/components/blog/types` (Task 1); image URLs from `docs/superpowers/plans/2026-08-11-blog-images.md` (Task 2).
- Produces: `posts: BlogPost[]` (sorted newest-first by `meta.date`), `getPostBySlug(slug: string): BlogPost | undefined`, `getPostsByCategory(category: BlogCategory | "All"): BlogPost[]` — all exported from `src/content/blog/posts/index.ts`, consumed by `blog-index-page.tsx` and `blog-post-page.tsx` in Task 6.

- [ ] **Step 1: Write each post file**

Each file follows this exact shape (shown for one post — repeat the pattern for all six using the content below):

```tsx
// src/content/blog/posts/five-minute-check-ins-that-work.tsx
import type { BlogPost, BlogPostMeta } from "@/components/blog/types"

const meta: BlogPostMeta = {
  slug: "five-minute-check-ins-that-work",
  title: "5-Minute Check-Ins That Actually Work",
  excerpt:
    "You don't need a spare period to find out how your class is doing. Three check-in formats that fit into the first five minutes, no prep required.",
  categories: ["SEL", "Classroom Tips"],
  date: "2026-06-02",
  readTime: "4 min read",
  author: "The PatchUp Team",
  image: "REPLACE_WITH_VERIFIED_URL_FROM_TASK_2",
  imageAlt: "REPLACE_WITH_ALT_TEXT_FROM_TASK_2",
}

function Content() {
  return (
    <>
      <p>
        Every teacher knows the feeling: the bell rings, twenty-six kids
        walk in carrying twenty-six different mornings, and you have about
        four minutes before the lesson has to start. A check-in only earns
        its place in that window if it's fast, honest, and doesn't need a
        worksheet.
      </p>
      <h2>Start with a scale, not a sentence</h2>
      <p>
        Asking "how is everyone feeling?" out loud gets you silence or
        performance. Asking students to hold up 1–5 fingers, or drop a
        number into a quick PatchUp check-in, gets you data you can act on
        in the same breath — a room full of 4s and 5s means you start
        teaching, a cluster of 2s means you spend two minutes on a
        grounding activity first.
      </p>
      <h2>Rotate the question, not the format</h2>
      <p>
        Keep the mechanism identical every day (same scale, same code,
        same thirty seconds) and change only the prompt: energy level on
        Monday, one word for how the weekend went on Tuesday, a color that
        matches their mood on Wednesday. Consistency in the format is what
        makes it fast; variety in the question is what keeps it honest.
      </p>
      <h2>Use it to decide, not just to know</h2>
      <p>
        A check-in that never changes what happens next is just a survey.
        Let the read on the room decide whether you open with a lesson, a
        reset activity, or two minutes of just talking. That's the
        difference between collecting a temperature and actually using it.
      </p>
    </>
  )
}

const post: BlogPost = { meta, Content }
export default post
```

Write the remaining five files with the same structure. Use this content for each:

**`belonging-when-classroom-doesnt-look-the-same.tsx`**
- title: `Building Belonging When Your Classroom Doesn't Look the Same`
- categories: `["Intercultural Communication"]`
- date: `2026-06-18`, readTime: `5 min read`
- excerpt: `Cultural difference in a classroom isn't a problem to manage — it's material to teach with. Three small moves that turn "different" into "ours."`
- Content (3 `<h2>` sections + intro `<p>`): intro paragraph on how diverse classrooms are often treated as a logistics problem rather than a strength; H2 "Name the difference before a student has to" (proactively naming and normalizing cultural differences rather than letting a student explain themselves under pressure); H2 "Give every culture in the room a turn, not a unit" (avoid the single "heritage month" treatment, weave it through the year); H2 "Belonging is a skill you can teach, not just a feeling you hope for" (intercultural communication as explicit, practiced skill, tying to PatchUp's ICC lessons).

**`when-a-lesson-plan-isnt-enough.tsx`**
- title: `What to Do When a Lesson Plan Isn't Enough`
- categories: `["SEL"]`
- date: `2026-07-01`, readTime: `4 min read`
- excerpt: `Some days the curriculum has to wait. A short framework for the moments when what your class needs isn't in today's plan.`
- Content: intro on the reality that some days a fight at recess or a hard morning derails the plan; H2 "Notice before you teach" (reading the room as a first step); H2 "Borrow five minutes, don't lose the day" (short activities/check-ins as a reset rather than abandoning the lesson); H2 "Build the flexibility in ahead of time" (having a standing library of short activities ready, tying to PatchUp's activities feature).

**`new-this-term-reset-activities.tsx`**
- title: `New This Term: Standalone Reset Activities`
- categories: `["Product"]`
- date: `2026-07-22`, readTime: `3 min read`
- excerpt: `A new set of drop-in breathing, grounding, and gratitude activities you can run in any spare moment — no lesson plan required.`
- Content: intro announcing the new activity library additions (breathing, grounding, gratitude); H2 "Built for the moments you can't plan for" (transitions, tough moments); H2 "How to try them" (short, direct instructions: open PatchUp, pick an activity, run it with a join code, no student accounts).

**`three-ways-to-use-transition-time.tsx`**
- title: `Three Ways to Use Transition Time for SEL`
- categories: `["Classroom Tips", "SEL"]`
- date: `2026-07-30`, readTime: `4 min read`
- excerpt: `The two minutes between subjects are usually wasted or chaotic. Here's how to turn them into some of the most useful SEL time in your day.`
- Content: intro on transition time being dead time by default; H2 "Hallway lineups" (a 30-second reflection prompt); H2 "Between-subject resets" (a short breathing/grounding activity); H2 "End-of-day check-outs" (a one-word share as dismissal ritual).

**`teaching-empathy-across-difference.tsx`** (this is the newest post — used as the hero)
- title: `Teaching Empathy Across Difference, Not Just About It`
- categories: `["Intercultural Communication"]`
- date: `2026-08-05`, readTime: `5 min read`
- excerpt: `Empathy units often stop at "everyone is different, and that's okay." Real intercultural communication asks students to actually practice understanding someone unlike them.`
- Content: intro contrasting "awareness" curricula with practiced skill-building; H2 "Awareness isn't the finish line" (naming that tolerance-only framing under-teaches the skill); H2 "Give students real disagreements to navigate" (structured activities where students reconcile different perspectives, not just learn facts about a culture); H2 "Make it routine, not a unit" (folding ICC practice into regular check-ins/activities year-round rather than a single unit).

- [ ] **Step 2: Write the aggregator index**

```ts
// src/content/blog/posts/index.ts
import type { BlogCategory, BlogPost } from "@/components/blog/types"
import fiveMinuteCheckIns from "./five-minute-check-ins-that-work"
import belonging from "./belonging-when-classroom-doesnt-look-the-same"
import lessonPlanIsntEnough from "./when-a-lesson-plan-isnt-enough"
import resetActivities from "./new-this-term-reset-activities"
import transitionTime from "./three-ways-to-use-transition-time"
import teachingEmpathy from "./teaching-empathy-across-difference"

export const posts: BlogPost[] = [
  fiveMinuteCheckIns,
  belonging,
  lessonPlanIsntEnough,
  resetActivities,
  transitionTime,
  teachingEmpathy,
].sort((a, b) => b.meta.date.localeCompare(a.meta.date))

export function getPostBySlug(slug: string): BlogPost | undefined {
  return posts.find((post) => post.meta.slug === slug)
}

export function getPostsByCategory(
  category: BlogCategory | "All"
): BlogPost[] {
  if (category === "All") return posts
  return posts.filter((post) => post.meta.categories.includes(category))
}
```

- [ ] **Step 3: Verify**

Run: `npm run typecheck`
Expected: passes. Fix any typos in the `categories` arrays (must be exactly `BlogCategory` values) if it fails.

- [ ] **Step 4: Commit**

```bash
git add src/content/blog/posts/
git commit -m "feat(blog): add six seed blog posts and aggregator index"
```

---

### Task 4: Post card components (main feed row, hero, sidebar compact)

**Files:**
- Create: `src/components/blog/blog-post-card.tsx`
- Create: `src/components/blog/featured-post.tsx`
- Create: `src/components/blog/blog-sidebar-card.tsx`

**Interfaces:**
- Consumes: `BlogPostMeta` from `@/components/blog/types` (Task 1); `Badge` from `@/components/ui/badge` (Task 1); `Card` primitives from `@/components/ui/card`.
- Produces: `BlogPostCard` (props: `{ meta: BlogPostMeta; variant?: "row" | "grid" }`), `FeaturedPost` (props: `{ meta: BlogPostMeta }`), `BlogSidebarCard` (props: `{ meta: BlogPostMeta }`) — all default exports, consumed by `blog-index-page.tsx` and `blog-post-page.tsx` in Task 6.

- [ ] **Step 1: Write `BlogPostCard`**

Row variant is used in the main feed list (image right, text left, divider below — matches teamlinkt.com/blog's list rows). Grid variant is used for related posts (image on top, stacked card — matches the 3-column highlight row style).

```tsx
// src/components/blog/blog-post-card.tsx
import { Link } from "react-router-dom"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import type { BlogPostMeta } from "@/components/blog/types"

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  })
}

export default function BlogPostCard({
  meta,
  variant = "row",
}: {
  meta: BlogPostMeta
  variant?: "row" | "grid"
}) {
  const isGrid = variant === "grid"

  return (
    <article
      className={cn(
        "group",
        isGrid
          ? "flex flex-col overflow-hidden rounded-3xl bg-card ring-1 ring-foreground/5"
          : "flex flex-col-reverse items-start gap-6 border-b border-border py-8 sm:flex-row sm:items-center sm:justify-between"
      )}
    >
      <div className={cn(isGrid ? "flex flex-1 flex-col gap-3 p-6" : "flex-1")}>
        <div className="flex flex-wrap gap-2">
          {meta.categories.map((category) => (
            <Badge key={category} variant="secondary">
              {category}
            </Badge>
          ))}
        </div>
        <h3
          className={cn(
            "mt-3 font-heading font-semibold text-foreground group-hover:text-primary",
            isGrid ? "text-lg" : "text-xl sm:text-2xl"
          )}
        >
          <Link to={`/blog/${meta.slug}`}>{meta.title}</Link>
        </h3>
        {isGrid && (
          <p className="text-sm text-muted-foreground">{meta.excerpt}</p>
        )}
        <p className="mt-2 text-sm text-muted-foreground">
          {meta.author} · {meta.readTime} · Published {formatDate(meta.date)}
        </p>
      </div>
      <Link
        to={`/blog/${meta.slug}`}
        className={cn(
          "block shrink-0 overflow-hidden rounded-2xl bg-muted",
          isGrid ? "aspect-[16/9] w-full" : "aspect-[4/3] w-full sm:w-64"
        )}
      >
        <img
          src={meta.image}
          alt={meta.imageAlt}
          className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
      </Link>
    </article>
  )
}
```

- [ ] **Step 2: Write `FeaturedPost`**

```tsx
// src/components/blog/featured-post.tsx
import { Link } from "react-router-dom"
import { Badge } from "@/components/ui/badge"
import type { BlogPostMeta } from "@/components/blog/types"

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  })
}

export default function FeaturedPost({ meta }: { meta: BlogPostMeta }) {
  return (
    <Link
      to={`/blog/${meta.slug}`}
      className="group relative block aspect-[4/3] overflow-hidden rounded-4xl bg-muted sm:aspect-[16/10]"
    >
      <img
        src={meta.image}
        alt={meta.imageAlt}
        className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 flex flex-col gap-3 p-6 sm:p-10">
        <div className="flex flex-wrap gap-2">
          {meta.categories.map((category) => (
            <Badge key={category} className="bg-primary text-primary-foreground">
              {category}
            </Badge>
          ))}
        </div>
        <h2 className="font-heading text-2xl font-semibold text-white sm:text-4xl">
          {meta.title}
        </h2>
        <p className="text-sm text-white/80">
          {meta.author} · {meta.readTime} · Published {formatDate(meta.date)}
        </p>
      </div>
    </Link>
  )
}
```

- [ ] **Step 3: Write `BlogSidebarCard`**

```tsx
// src/components/blog/blog-sidebar-card.tsx
import { Link } from "react-router-dom"
import { Badge } from "@/components/ui/badge"
import type { BlogPostMeta } from "@/components/blog/types"

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  })
}

export default function BlogSidebarCard({ meta }: { meta: BlogPostMeta }) {
  return (
    <article className="border-b border-border py-5 first:pt-0 last:border-b-0">
      <div className="flex flex-wrap gap-2">
        {meta.categories.map((category) => (
          <Badge key={category} variant="secondary">
            {category}
          </Badge>
        ))}
      </div>
      <h4 className="mt-2 font-heading text-base font-semibold text-foreground hover:text-primary">
        <Link to={`/blog/${meta.slug}`}>{meta.title}</Link>
      </h4>
      <p className="mt-1 text-xs text-muted-foreground">
        {meta.author} · {meta.readTime} · {formatDate(meta.date)}
      </p>
    </article>
  )
}
```

- [ ] **Step 4: Verify**

Run: `npm run typecheck && npm run lint`
Expected: both pass. These components aren't rendered anywhere yet, so there's nothing to visually check until Task 6 — that's fine, this task's deliverable is the components compiling cleanly.

- [ ] **Step 5: Commit**

```bash
git add src/components/blog/blog-post-card.tsx src/components/blog/featured-post.tsx src/components/blog/blog-sidebar-card.tsx
git commit -m "feat(blog): add post card, featured post, and sidebar card components"
```

---

### Task 5: Category tabs filter

**Files:**
- Create: `src/components/blog/category-tabs.tsx`

**Interfaces:**
- Consumes: `BlogCategory` from `@/components/blog/types`; `cn` from `@/lib/utils`.
- Produces: `CategoryTabs` (props: `{ active: BlogCategory | "All"; onChange: (category: BlogCategory | "All") => void }`), default export, consumed by `blog-index-page.tsx` in Task 6.

- [ ] **Step 1: Write the component**

Styled as rounded pills using the existing `Button` visual language (primary blue active state), not TeamLinkt's underline-tab look — per `CLAUDE.md`, match this app's existing components rather than the reference site's visual style.

```tsx
// src/components/blog/category-tabs.tsx
import { cn } from "@/lib/utils"
import type { BlogCategory } from "@/components/blog/types"

const categories: (BlogCategory | "All")[] = [
  "All",
  "SEL",
  "Intercultural Communication",
  "Product",
  "Classroom Tips",
]

export default function CategoryTabs({
  active,
  onChange,
}: {
  active: BlogCategory | "All"
  onChange: (category: BlogCategory | "All") => void
}) {
  return (
    <div role="tablist" className="flex flex-wrap gap-2">
      {categories.map((category) => {
        const isActive = category === active
        return (
          <button
            key={category}
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(category)}
            className={cn(
              "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
              isActive
                ? "border-transparent bg-primary text-primary-foreground"
                : "border-border bg-background text-muted-foreground hover:text-foreground"
            )}
          >
            {category}
          </button>
        )
      })}
    </div>
  )
}
```

- [ ] **Step 2: Verify**

Run: `npm run typecheck && npm run lint`
Expected: both pass.

- [ ] **Step 3: Commit**

```bash
git add src/components/blog/category-tabs.tsx
git commit -m "feat(blog): add category filter tabs"
```

---

### Task 6: Blog index page and post page, wired into routing

**Files:**
- Create: `src/pages/blog-index-page.tsx`
- Create: `src/pages/blog-post-page.tsx`
- Create: `src/components/blog/related-posts.tsx`
- Modify: `src/App.tsx`

**Interfaces:**
- Consumes: `posts`, `getPostBySlug`, `getPostsByCategory` (Task 3); `FeaturedPost`, `BlogPostCard`, `BlogSidebarCard`, `CategoryTabs` (Tasks 4–5); `HeroHeader` from `@/components/hero-section/header`; `FooterSection` from `@/components/footer`; `CallToActionTwo` from `@/components/call-to-action-2`.
- Produces: routed pages at `/blog` and `/blog/:slug`.

- [ ] **Step 1: Write `RelatedPosts`**

```tsx
// src/components/blog/related-posts.tsx
import BlogPostCard from "@/components/blog/blog-post-card"
import type { BlogPost } from "@/components/blog/types"

export default function RelatedPosts({ posts }: { posts: BlogPost[] }) {
  if (posts.length === 0) return null

  return (
    <section className="mt-16 border-t border-border pt-16">
      <h2 className="font-heading text-2xl font-semibold text-foreground">
        More from the blog
      </h2>
      <div className="mt-8 grid gap-6 sm:grid-cols-3">
        {posts.slice(0, 3).map((post) => (
          <BlogPostCard key={post.meta.slug} meta={post.meta} variant="grid" />
        ))}
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Write `blog-index-page.tsx`**

Main feed shows all posts except the hero, filterable by category, paginated with "Load More" (4 at a time). Sidebar shows the Intercultural Communication posts (the second pillar), independent of the main feed's filter — this is the "second feed" from the reference layout.

```tsx
// src/pages/blog-index-page.tsx
import { useMemo, useState } from "react"
import { HeroHeader } from "@/components/hero-section/header"
import FooterSection from "@/components/footer"
import CallToActionTwo from "@/components/call-to-action-2"
import FeaturedPost from "@/components/blog/featured-post"
import BlogSidebarCard from "@/components/blog/blog-sidebar-card"
import BlogPostCard from "@/components/blog/blog-post-card"
import CategoryTabs from "@/components/blog/category-tabs"
import { Button } from "@/components/ui/button"
import { posts, getPostsByCategory } from "@/content/blog/posts"
import type { BlogCategory } from "@/components/blog/types"

const PAGE_SIZE = 4

export default function BlogIndexPage() {
  const [category, setCategory] = useState<BlogCategory | "All">("All")
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)

  const [hero, ...rest] = posts
  const spotlightPosts = useMemo(
    () =>
      posts.filter((post) =>
        post.meta.categories.includes("Intercultural Communication")
      ),
    []
  )

  const filteredFeed = useMemo(() => {
    const feed =
      category === "All" ? rest : getPostsByCategory(category).filter((p) => p.meta.slug !== hero.meta.slug)
    return feed
  }, [category, rest, hero.meta.slug])

  const visiblePosts = filteredFeed.slice(0, visibleCount)
  const hasMore = visibleCount < filteredFeed.length

  return (
    <div className="flex min-h-screen flex-col">
      <HeroHeader />
      <main className="flex-1 pt-24 lg:pt-28">
        <div className="mx-auto max-w-6xl px-6">
          <h1 className="font-heading text-4xl font-semibold text-foreground">
            The PatchUp Blog
          </h1>
          <p className="mt-3 max-w-2xl text-lg text-muted-foreground">
            SEL, intercultural communication, and classroom ideas from the
            PatchUp team.
          </p>

          <div className="mt-10 grid gap-10 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <FeaturedPost meta={hero.meta} />
            </div>
            <div className="lg:col-span-1">
              <h2 className="font-heading text-lg font-semibold text-foreground">
                Building belonging
              </h2>
              <div className="mt-4">
                {spotlightPosts.map((post) => (
                  <BlogSidebarCard key={post.meta.slug} meta={post.meta} />
                ))}
              </div>
            </div>
          </div>

          <div className="mt-16 grid gap-10 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <CategoryTabs
                active={category}
                onChange={(next) => {
                  setCategory(next)
                  setVisibleCount(PAGE_SIZE)
                }}
              />
              <div className="mt-6">
                {visiblePosts.map((post) => (
                  <BlogPostCard key={post.meta.slug} meta={post.meta} />
                ))}
                {visiblePosts.length === 0 && (
                  <p className="py-8 text-muted-foreground">
                    No posts in this category yet.
                  </p>
                )}
              </div>
              {hasMore && (
                <div className="mt-8 flex justify-center">
                  <Button
                    variant="outline"
                    onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
                  >
                    Load More
                  </Button>
                </div>
              )}
            </div>
            <div className="lg:col-span-1" />
          </div>
        </div>

        <div className="mt-20">
          <CallToActionTwo />
        </div>
      </main>
      <FooterSection />
    </div>
  )
}
```

- [ ] **Step 3: Write `blog-post-page.tsx`**

```tsx
// src/pages/blog-post-page.tsx
import { Link, useParams } from "react-router-dom"
import { HeroHeader } from "@/components/hero-section/header"
import FooterSection from "@/components/footer"
import CallToActionTwo from "@/components/call-to-action-2"
import RelatedPosts from "@/components/blog/related-posts"
import { Badge } from "@/components/ui/badge"
import { getPostBySlug, posts } from "@/content/blog/posts"

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  })
}

export default function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>()
  const post = slug ? getPostBySlug(slug) : undefined

  if (!post) {
    return (
      <div className="flex min-h-screen flex-col">
        <HeroHeader />
        <main className="flex-1 pt-24 lg:pt-28">
          <div className="mx-auto max-w-3xl px-6 py-24 text-center">
            <h1 className="font-heading text-3xl font-semibold text-foreground">
              Post not found
            </h1>
            <p className="mt-3 text-muted-foreground">
              We couldn't find that post.
            </p>
            <Link to="/blog" className="mt-6 inline-block text-primary hover:underline">
              Back to the blog
            </Link>
          </div>
        </main>
        <FooterSection />
      </div>
    )
  }

  const { meta, Content } = post
  const related = posts.filter((p) => p.meta.slug !== meta.slug)

  return (
    <div className="flex min-h-screen flex-col">
      <HeroHeader />
      <main className="flex-1 pt-24 lg:pt-28">
        <article className="mx-auto max-w-3xl px-6">
          <div className="flex flex-wrap gap-2">
            {meta.categories.map((category) => (
              <Badge key={category} variant="secondary">
                {category}
              </Badge>
            ))}
          </div>
          <h1 className="mt-4 font-heading text-3xl font-semibold text-foreground sm:text-5xl">
            {meta.title}
          </h1>
          <p className="mt-4 text-sm text-muted-foreground">
            {meta.author} · {meta.readTime} · Published {formatDate(meta.date)}
          </p>
          <div className="mt-8 aspect-[16/9] overflow-hidden rounded-4xl bg-muted">
            <img
              src={meta.image}
              alt={meta.imageAlt}
              className="size-full object-cover"
            />
          </div>
          <div className="prose prose-neutral mt-10 max-w-none prose-headings:font-heading prose-headings:font-semibold prose-a:text-primary">
            <Content />
          </div>
          <RelatedPosts posts={related} />
        </article>
        <div className="mt-20">
          <CallToActionTwo />
        </div>
      </main>
      <FooterSection />
    </div>
  )
}
```

Note: this uses the `prose` classes from `@tailwindcss/typography`. Check `package.json` first — if that plugin isn't installed, skip the `prose*` classes and instead style headings/paragraphs directly:

```tsx
          <div className="mt-10 max-w-none space-y-6 [&_h2]:font-heading [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:text-foreground [&_h2]:mt-10 [&_p]:text-lg [&_p]:leading-relaxed [&_p]:text-muted-foreground">
            <Content />
          </div>
```

Use whichever variant matches what's actually installed — confirm via `cat package.json | grep typography` before writing this step.

- [ ] **Step 4: Wire routes into `App.tsx`**

In `src/App.tsx`, add the imports near the other page import and two routes inside `<Routes>`:

```tsx
import BlogIndexPage from "@/pages/blog-index-page"
import BlogPostPage from "@/pages/blog-post-page"
```

```tsx
        <Route path="/blog" element={<BlogIndexPage />} />
        <Route path="/blog/:slug" element={<BlogPostPage />} />
```

Place these routes directly after the existing `<Route path="/contact" element={<ContactPage />} />` line (`src/App.tsx:105`).

- [ ] **Step 5: Verify**

Run: `npm run typecheck && npm run lint`
Expected: both pass.

Then with `npm run dev` running, visit `/blog` in the browser and confirm: hero post renders with image, sidebar shows the two Intercultural Communication posts, category tabs filter the main feed, "Load More" appears once there are more than 4 filtered posts and reveals more on click. Click into a post, confirm `/blog/<slug>` renders the article, category badges, image, and related posts, and that `/blog/does-not-exist` shows the not-found state.

- [ ] **Step 6: Commit**

```bash
git add src/pages/blog-index-page.tsx src/pages/blog-post-page.tsx src/components/blog/related-posts.tsx src/App.tsx
git commit -m "feat(blog): add blog index and post pages, wire into routing"
```

---

### Task 7: Add Blog to site navigation

**Files:**
- Modify: `src/components/hero-section/header.tsx:9-14`
- Modify: `src/components/footer.tsx:3-25`

**Interfaces:**
- None new — this task only adds links to existing nav arrays.

- [ ] **Step 1: Add to header nav**

In `src/components/hero-section/header.tsx`, add a `Blog` entry to `menuItems` (around line 9-14):

```tsx
const menuItems = [
    { name: 'Features', href: '/#features' },
    { name: 'Insights', href: '/#insights' },
    { name: 'Blog', href: '/blog' },
    { name: 'Pricing', href: '/#pricing' },
    { name: 'Contact', href: '/contact' },
]
```

- [ ] **Step 2: Add to footer nav**

In `src/components/footer.tsx`, add a `Blog` entry to `links` (around line 3-25), placed after "For Teachers" and before "Privacy":

```tsx
const links = [
    {
        title: 'Lessons & Activities',
        href: '/#features',
    },
    {
        title: 'Pricing',
        href: '/#pricing',
    },
    {
        title: 'For Teachers',
        href: '/#pricing',
    },
    {
        title: 'Blog',
        href: '/blog',
    },
    {
        // No privacy page exists yet, so this points at contact until there is one.
        title: 'Privacy',
        href: '/contact',
    },
    {
        title: 'Contact',
        href: '/contact',
    },
]
```

- [ ] **Step 3: Verify**

Run: `npm run typecheck && npm run lint`
Expected: both pass. With `npm run dev` running, confirm "Blog" appears in both the desktop header nav and the mobile menu (resize the browser or use device toolbar), and in the footer, and that clicking it navigates to `/blog`.

- [ ] **Step 4: Commit**

```bash
git add src/components/hero-section/header.tsx src/components/footer.tsx
git commit -m "feat(blog): add Blog link to header and footer navigation"
```

---

### Task 8: Full build verification

**Files:** none (verification only)

- [ ] **Step 1: Full typecheck, lint, and production build**

Run: `npm run typecheck && npm run lint && npm run build`
Expected: all three succeed with no errors.

- [ ] **Step 2: Manual walkthrough on `npm run preview`**

Run: `npm run build && npm run preview`, then in the browser walk through: `/` (confirm header/footer show the new Blog link and nothing else on the homepage regressed), `/blog` (hero, sidebar, tabs, load more), one post page, and `/blog/nonexistent-slug` (not-found state). Check both desktop and a narrow (mobile) viewport width.

- [ ] **Step 3: Commit if any fixes were needed**

If Steps 1-2 required fixes, stage and commit them:

```bash
git add -A
git commit -m "fix(blog): address build/verification issues"
```

If no fixes were needed, this task produces no commit — just confirmation everything is green.
