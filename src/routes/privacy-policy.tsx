import { createFileRoute } from '@tanstack/react-router'
import { allPages } from 'content-collections'

import { InfoPage } from '@/components/info-page'
import { findPage } from '@/lib/blog'
import { pageMeta } from '@/lib/site'

// The text for this page is in content/pages/privacy-policy.md
export const Route = createFileRoute('/privacy-policy')({
  loader: () => findPage(allPages, 'privacy-policy'),
  head: ({ loaderData: page }) =>
    page
      ? pageMeta({ title: page.title, description: page.description, path: '/privacy-policy' })
      : {},
  component: () => (
    <InfoPage page={Route.useLoaderData()} eyebrow="Legal" showUpdated />
  ),
})
