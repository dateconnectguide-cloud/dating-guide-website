import {
  HeadContent,
  Link,
  Scripts,
  createRootRoute,
} from '@tanstack/react-router'

import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { siteDescription, siteName, siteUrl } from '@/lib/site'

import '../styles.css'

export const Route = createRootRoute({
  notFoundComponent: () => (
    <div className="container-page py-24">
      <p className="eyebrow text-teal-700">Error 404</p>
      <h1 className="mt-3 text-4xl font-semibold text-navy-900">
        We couldn’t find that page
      </h1>
      <p className="mt-4 max-w-xl text-lg text-slate">
        The article or page may have moved. Try the full article list or head
        back to the homepage.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link to="/articles" className="btn btn-dark">
          Browse all articles
        </Link>
        <Link to="/" className="btn border border-mist text-navy-900 hover:border-teal-400">
          Go to homepage
        </Link>
      </div>
    </div>
  ),
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { name: 'theme-color', content: '#09142b' },
      { title: siteName },
      { name: 'description', content: siteDescription },
      { property: 'og:site_name', content: siteName },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
    links: [
      { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
      { rel: 'icon', href: '/favicon.ico', sizes: 'any' },
    ],
    scripts: [
      {
        type: 'application/ld+json',
        children: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: siteName,
          url: siteUrl,
          description: siteDescription,
        }),
      },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body className="flex min-h-screen flex-col">
        <a
          href="#main-content"
          className="sr-only z-50 rounded-full bg-teal-300 px-5 py-3 font-semibold text-navy-950 focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <Scripts />
      </body>
    </html>
  )
}
