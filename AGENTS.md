# Date & Connect Guide — agent notes

An editorial content site (TanStack Start + React 19 + Content Collections + Tailwind v4) for adults worldwide: dating platform reviews, adult chat platform comparisons, virtual companionship guides, dating advice, and safety tips. No database, no auth. The only backend feature is a Netlify Forms contact form. The site owner is a beginner, so keep content editable as Markdown and keep settings in `src/lib/site.ts`.

## Key directories

- `content/posts/*.md` — articles. Frontmatter: `title`, `summary`, `date` ('YYYY-MM-DD'), optional `slug`, `updated`, `featured` (bool), `categories` (topic names), `image` (e.g. `img/topic-safety.png`), `imageAlt`. Schema lives in `src/lib/post-content.ts`.
- `content/pages/*.md` — information pages (`about`, `contact`, `privacy-policy`, `affiliate-disclosure`). Frontmatter: `title`, `description`. Looked up by file name via `findPage(allPages, key)`.
- `content/templates/` — copy-me template for new articles. Not part of any collection; never published.
- `content-collections.ts` — `posts` and `pages` collections; adds `readingMinutes` and sanitized `html`.
- `src/lib/site.ts` — site name/description/URL, nav (`linkOptions`), topics (slug ↔ name ↔ image), `imageUrl()` (Netlify Image CDN helper) and `pageMeta()` (title/description/OG/canonical).
- `src/lib/blog.ts` — sorting, topic filtering, related posts, `findPost`/`findPage` (throw `notFound()`).
- `src/lib/ui.ts` — `proseGuide` class string for long-form Markdown.
- `src/components/` — header (mobile menu), footer, article cards (`ArticleCard`, `FeatureCard`, `ArticleRow`, `TopicBadge`), `PageHero`, `InfoPage`, `ContactForm`, inline SVG icons.
- `src/routes/` — `/`, `/articles`, `/articles/$slug`, `/topics/$slug`, `/about`, `/contact`, `/privacy-policy`, `/affiliate-disclosure`, `/sitemap.xml` (server route).
- `public/img/` — AI-generated editorial illustrations (hero + one per topic). Always render through `imageUrl(src, width)`, never the raw PNG.
- `public/contact-form.html` — static Netlify Forms registration. Field names must match `src/components/contact-form.tsx`.

## Conventions and decisions

- Topics are defined once in `site.ts`; article `categories` must use the exact topic `name`. Topic URLs use the `slug`. Unknown category names render as plain badges.
- Content rules (product promise): no fabricated reviews, star ratings, invented quotes or testimonials, no explicit imagery, no affiliate links unless labelled and disclosed. Reviews describe platform *types* and criteria rather than making unverified claims about named brands.
- Theme colours/fonts are Tailwind v4 `@theme` tokens in `src/styles.css` (navy-*, teal-*, ink, slate, mist, paper; Fraunces display + Figtree body, self-hosted via @fontsource). Button classes: `btn` + `btn-primary` / `btn-ghost` / `btn-dark`. Don't `@apply` plugin classes (e.g. `prose`) — use `proseGuide` instead.
- Accessibility: skip link, 44–48px tap targets, visible focus rings, `prefers-reduced-motion` respected, stretched-link cards with badges raised via `z-10`.
- SEO: every route's `head` uses `pageMeta()`; articles add JSON-LD. Update `siteUrl` and `public/robots.txt` if the domain changes.
- Contact form posts to `/contact-form.html` (not `/`, which SSR owns). Netlify Forms is enabled via the `.netlify/features` marker.
- Markdown is sanitized at build time (`sanitize-html`); keep that when extending.
- Don't edit/commit generated `.content-collections/` or `src/routeTree.gen.ts`.

## Ideas for future work

Newsletter signup (Netlify Forms), more articles per topic, named-platform reviews once tested first-hand, analytics with a consent banner (update the Privacy Policy first).
