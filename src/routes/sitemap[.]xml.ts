import { createFileRoute } from '@tanstack/react-router'
import { allPosts } from 'content-collections'

import { siteUrl, topics } from '@/lib/site'

// Generates /sitemap.xml automatically from every article and topic.
export const Route = createFileRoute('/sitemap.xml')({
  server: {
    handlers: {
      GET: () => {
        const entries = [
          { path: '/', lastmod: undefined },
          { path: '/articles', lastmod: undefined },
          ...topics.map((topic) => ({ path: `/topics/${topic.slug}`, lastmod: undefined })),
          ...allPosts.map((post) => ({
            path: `/articles/${post.slug}`,
            lastmod: post.updated ?? post.date,
          })),
          { path: '/about', lastmod: undefined },
          { path: '/contact', lastmod: undefined },
          { path: '/privacy-policy', lastmod: undefined },
          { path: '/affiliate-disclosure', lastmod: undefined },
        ]
        const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
  .map(
    ({ path, lastmod }) =>
      `  <url><loc>${siteUrl}${path}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}</url>`,
  )
  .join('\n')}
</urlset>
`
        return new Response(xml, {
          headers: {
            'Content-Type': 'application/xml; charset=utf-8',
            'Cache-Control': 'public, max-age=3600',
          },
        })
      },
    },
  },
})
