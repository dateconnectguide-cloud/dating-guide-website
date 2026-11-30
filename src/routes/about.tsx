import { createFileRoute } from '@tanstack/react-router'
import { allPages } from 'content-collections'

import { InfoPage } from '@/components/info-page'
import { findPage } from '@/lib/blog'
import { pageMeta } from '@/lib/site'

// The text for this page is in content/pages/about.md
export const Route = createFileRoute('/about')({
  loader: () => findPage(allPages, 'about'),
  head: ({ loaderData: page }) =>
    page
      ? pageMeta({ title: page.title, description: page.description, path: '/about' })
      : {},
  component: () => (
    <InfoPage page={Route.useLoaderData()} eyebrow="Who we are" />
  ),
})
