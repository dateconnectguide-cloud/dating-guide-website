# Date & Connect Guide

A professional, mobile-friendly guide for adults worldwide who want to date and connect online with confidence. The site publishes:

1. Honest online dating platform reviews
2. Adult chat platform comparisons
3. Virtual companionship guides
4. Online dating advice
5. Online dating safety tips

It also includes About Us, Contact (with a working contact form), Privacy Policy, and Affiliate Disclosure pages.

## Key technologies

- **TanStack Start + React** for pages and routing
- **Markdown + Content Collections** for articles and information pages — no database or CMS to manage
- **Tailwind CSS** for styling (dark navy, white, and soft teal theme)
- **Netlify Forms** for contact form submissions
- **Netlify Image CDN** for fast, automatically resized images

## Updating the website (beginner guide)

You only need a text editor. Each change below is a single file.

| I want to… | Edit this |
| --- | --- |
| Add a new article | Copy `content/templates/new-article.md` into `content/posts/`, rename it, and fill it in |
| Edit an article | The matching file in `content/posts/` |
| Change About Us, Contact intro, Privacy Policy or Affiliate Disclosure text | The matching file in `content/pages/` |
| Change the site name, tagline, description, menu, or topics | `src/lib/site.ts` |
| Show a public contact email | Set `contactEmail` in `src/lib/site.ts` |
| Update the "last updated" date on legal pages | `legalLastUpdated` in `src/lib/site.ts` |
| Change the colours or fonts | The `@theme` block at the top of `src/styles.css` |
| Add an image | Put it in `public/img/` and reference it as `img/your-file.png` in an article |

### Article tips

- Topic names under `categories:` must match a topic `name` in `src/lib/site.ts` exactly (for example `Safety Tips`).
- Set `featured: true` on one article to make it the homepage "Editor's pick".
- Don't change an article's `slug` after publishing — it is the article's web address.
- Keep the site's promise: no fabricated reviews, fake testimonials, or unlabelled affiliate links.

New articles automatically appear on the homepage, the All Articles page, their topic pages, and the sitemap.

## Run locally

Requires Node.js 22.13+ or 24.

```bash
pnpm install
netlify dev        # or: pnpm dev
```

Then open the URL shown in the terminal. The contact form only delivers submissions on the deployed Netlify site.

Other scripts: `pnpm test` (content and Markdown tests), `pnpm typecheck`, `pnpm format`.

## Search engine features

- Unique page titles, descriptions, canonical links, and social sharing tags on every page
- Article structured data (JSON-LD)
- An automatic `/sitemap.xml` and a `robots.txt`

If you connect a custom domain, update `siteUrl` in `src/lib/site.ts` and the sitemap line in `public/robots.txt`.

## Before going live

- Have the Privacy Policy and Affiliate Disclosure reviewed for the countries you operate in.
- If you join an affiliate programme, update `content/pages/affiliate-disclosure.md` and label every affiliate link.
- Turn on email notifications for contact form submissions in the Netlify dashboard (Open Manage and search for "forms").
