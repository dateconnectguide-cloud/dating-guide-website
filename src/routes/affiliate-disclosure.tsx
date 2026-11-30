import { createFileRoute } from '@tanstack/react-router'
import { allPages } from 'content-collections'

import { InfoPage } from '@/components/info-page'
import { findPage } from '@/lib/blog'
import { pageMeta } from '@/lib/site'

// The text for this page is in content/pages/affiliate-disclosure.md
export const Route = createFileRoute('/affiliate-disclosure')({
  loader: () => findPage(allPages, 'affiliate-disclosure'),
  head: ({ loaderData: page }) =>
    page
      ? pageMeta({ title: page.title, description: page.description, path: '/affiliate-disclosure' })
      : {},
  component: () => (
    <InfoPage page={Route.useLoaderData()} eyebrow="Transparency" showUpdated />
  ),
})
