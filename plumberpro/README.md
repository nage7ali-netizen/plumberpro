# PlumberPro

A complete marketing + marketplace website for **PlumberPro**, a SaaS
platform connecting homeowners with professional plumbers across the US.
Built with Next.js 15 (App Router), TypeScript, Tailwind CSS v4, Framer
Motion, and Lucide icons.

## Tech stack

| Layer       | Choice                                              |
|-------------|------------------------------------------------------|
| Framework   | Next.js 15 (App Router, React 19, Server Components) |
| Language    | TypeScript (strict mode)                              |
| Styling     | Tailwind CSS v4 (CSS-first `@theme` config)          |
| UI system   | Hand-built shadcn-style primitives (Button, Card, Badge, Input) |
| Animation   | Framer Motion                                        |
| Icons       | lucide-react                                         |
| Font        | Inter (via `next/font/google`)                       |

## Getting started

```bash
# 1. Install dependencies
npm install

# 2. Run the dev server
npm run dev

# 3. Open http://localhost:3000
```

Build & run for production:

```bash
npm run build
npm start
```

Requires Node.js 18.18+ (Node 20+ recommended).

## Project structure

```
app/
  layout.tsx              Root layout: Inter font, global SEO metadata, Organization JSON-LD
  page.tsx                Homepage (composes all homepage sections)
  globals.css             Tailwind v4 theme tokens + glassmorphism/neumorphism utilities
  sitemap.ts              Dynamic XML sitemap (static pages + plumbers + blog posts)
  robots.ts               robots.txt rules
  not-found.tsx           Custom 404 page

  search/page.tsx         Plumber search results (filter sidebar + grid)
  plumber/[slug]/page.tsx Plumber profile (portfolio, reviews, booking form, LocalBusiness JSON-LD)
  pricing/page.tsx        Pricing page (Free / Starter / Pro / Premium)
  about/page.tsx          About page
  blog/page.tsx           Blog listing
  blog/[slug]/page.tsx    Blog post detail (Article JSON-LD)
  contact/page.tsx        Contact page
  login/page.tsx          Login page
  register/page.tsx       Register page (homeowner / plumber toggle)

components/
  ui/                     Button, Card, Badge, Input (variant systems via CVA)
  sections/               Hero, ServicesGrid, FeaturedPlumbers, HowItWorks,
                          WhyChooseUs, Testimonials, CtaPlumbers
  Navbar.tsx              Sticky glassmorphism navbar + mobile drawer
  Footer.tsx              Dark multi-column footer
  Logo.tsx                Shield + faucet + drop mark (4 variants)
  PlumberCard.tsx         Plumber result card (photo, rating, price, availability)
  SearchBar.tsx           Service dropdown + ZIP input + search button
  SearchFilters.tsx       Search results filter sidebar
  RatingStars.tsx         Partial-fill star rating with review count
  BookingForm.tsx         Client-side booking request form
  RegisterForm.tsx        Client-side registration form
  StatCounter.tsx         Count-up animated stat
  FadeIn.tsx              Scroll-reveal + stagger animation wrappers

lib/
  types.ts                Shared TypeScript domain types
  data.ts                 Mock data (plumbers, services, pricing, testimonials, blog)
  utils.ts                cn() class helper, price/count formatters
```

## Design system

- **Colors** — Primary Blue `#0066FF`, Success Green `#00C853`, Action
  Orange `#FF6D00`, Background `#F8FAFC`, Text `#0F172A`. All defined as
  Tailwind v4 theme tokens in `app/globals.css` (`--color-primary`, etc.),
  so they're available as `bg-primary`, `text-success`, `border-accent`,
  and so on, anywhere in the app.
- **Glassmorphism** — `.glass` / `.glass-dark` utility classes (frosted,
  translucent, blurred) used on the navbar, hero search bar, mobile
  drawer, and testimonial carousel.
- **Neumorphism** — `.neu` / `.neu-inset` utility classes used subtly on
  the search bar's input pills for soft depth without heavy skeuomorphism.
- **Radius / shadows** — `--radius-card`, `--shadow-soft`, `--shadow-lift`,
  `--shadow-glow` theme tokens keep corner rounding and elevation
  consistent across every card and panel.
- **Typography** — Inter, loaded via `next/font/google` and wired into
  the Tailwind `font-sans` token so no FOUT/layout shift.

## Animations

- **Page load** — Hero headline, subhead, search bar, and stats stagger
  in with Framer Motion on mount.
- **Scroll reveals** — `FadeIn` / `StaggerGroup` / `StaggerItem` in
  `components/FadeIn.tsx` wrap section content and trigger via
  `whileInView`, Framer Motion's built-in Intersection Observer.
- **Hover** — Cards and buttons lift on hover (`hover:-translate-y-1` +
  increased shadow) via the shared `Card` and `Button` components.
- **Hero** — Floating SVG icons drift with an infinite loop animation;
  homepage and About stats count up once they scroll into view
  (`StatCounter.tsx`).
- **Testimonials** — Auto-advancing carousel (5.5s interval, pauses on
  hover) with manual prev/next controls and dot indicators.
- All animation respects `prefers-reduced-motion` (see `globals.css`).

## Logo

`components/Logo.tsx` renders an inline SVG mark: a shield (trust /
licensing) containing a faucet silhouette with a single water drop —
blue shield, green drop, flat and minimal so it scales cleanly from a
20px favicon to a full wordmark. Variants: `horizontal` (default),
`vertical`, `icon` (mark only), and `white` (for dark backgrounds, used
in the footer).

## SEO

- Per-page `generateMetadata` / `metadata` exports with titles,
  descriptions, canonical URLs, Open Graph, and Twitter Card tags.
- JSON-LD structured data:
  - `Organization` schema in the root layout.
  - `LocalBusiness` + `Review`/`AggregateRating` schema on each plumber
    profile page.
  - `Article` schema on each blog post.
- `app/sitemap.ts` generates an XML sitemap covering static pages, every
  plumber profile, and every blog post.
- `app/robots.ts` generates `robots.txt`, disallowing `/login`,
  `/register`, and `/api/`.
- Semantic HTML throughout (`<nav>`, `<main>`, `<article>`, `<aside>`,
  heading hierarchy starting at a single `<h1>` per page), descriptive
  `alt` text on all images, and accessible labels on interactive
  controls.

## Data

All content (plumbers, services, pricing plans, testimonials, blog
posts) is generated from `lib/data.ts` as realistic mock data — there is
no backend or database wired up. To connect real data:

1. Replace the exports in `lib/data.ts` with calls to your API / database
   (e.g. inside each page's server component, or via a `lib/api.ts`
   fetch layer).
2. Keep the shapes defined in `lib/types.ts` so components don't need to
   change.
3. Wire `BookingForm.tsx`, `RegisterForm.tsx`, and the contact form to
   real submit handlers (currently they simulate success client-side).

## Notes on images

Plumber photos and portfolio images use placeholder URLs from
`images.unsplash.com` and `i.pravatar.cc` (both allow-listed in
`next.config.ts` under `images.remotePatterns`). Swap these for your own
CDN/storage URLs in production, and add a real `/public/og-image.png`
and `/public/logo.png` for social sharing (referenced in
`app/layout.tsx` metadata).

## Performance notes

- Images use `next/image` with explicit `sizes` for responsive loading
  and `priority` only on above-the-fold images (hero cover photos, first
  few grid cards).
- Fonts load via `next/font` (self-hosted, no external request, no
  layout shift).
- Heavy interactivity (search filtering, carousels, forms) is isolated
  to small client components; page shells and data-heavy sections
  (profile, blog) stay server components.
- Tailwind v4's CSS-first engine ships only the utility classes actually
  used, keeping CSS payload small.

## What's not included

This is a frontend-only implementation with mock data. Authentication,
payments, a real booking/dispatch backend, and email notifications are
not implemented — the Login/Register/Booking/Contact forms are UI-only
and simulate success on submit.
