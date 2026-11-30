import type { ReactNode } from 'react'
import type { Page } from 'content-collections'

import { formatDate } from '@/lib/blog'
import { legalLastUpdated } from '@/lib/site'
import { proseGuide } from '@/lib/ui'
import { PageHero } from './page-hero'

/** Layout for information pages whose text lives in content/pages/*.md */
export function InfoPage({
  page,
  eyebrow,
  showUpdated = false,
  children,
}: {
  page: Page
  eyebrow: string
  showUpdated?: boolean
  children?: ReactNode
}) {
  return (
    <>
      <PageHero eyebrow={eyebrow} title={page.title} intro={page.description} />
      <div className="container-page pt-12">
        {showUpdated && (
          <p className="mb-8 text-sm text-slate">
            Last updated{' '}
            <time dateTime={legalLastUpdated}>{formatDate(legalLastUpdated)}</time>
          </p>
        )}
        <div className={`${proseGuide} max-w-[70ch]`} dangerouslySetInnerHTML={{ __html: page.html }} />
        {children}
      </div>
    </>
  )
}
