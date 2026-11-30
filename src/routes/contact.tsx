import { createFileRoute } from '@tanstack/react-router'
import { allPages } from 'content-collections'

import { ContactForm } from '@/components/contact-form'
import { Mail } from '@/components/icons'
import { PageHero } from '@/components/page-hero'
import { findPage } from '@/lib/blog'
import { contactEmail, pageMeta } from '@/lib/site'
import { proseGuide } from '@/lib/ui'

// The introduction text for this page is in content/pages/contact.md
export const Route = createFileRoute('/contact')({
  loader: () => findPage(allPages, 'contact'),
  head: ({ loaderData: page }) =>
    page
      ? pageMeta({ title: page.title, description: page.description, path: '/contact' })
      : {},
  component: ContactPage,
})

function ContactPage() {
  const page = Route.useLoaderData()
  return (
    <>
      <PageHero eyebrow="Get in touch" title={page.title} intro={page.description} />
      <div className="container-page grid gap-12 pt-12 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <div className={proseGuide} dangerouslySetInnerHTML={{ __html: page.html }} />
          {contactEmail && (
            <p className="mt-8 flex items-center gap-3 text-navy-900">
              <Mail className="text-teal-600" />
              <a href={`mailto:${contactEmail}`} className="link">
                {contactEmail}
              </a>
            </p>
          )}
        </div>
        <ContactForm />
      </div>
    </>
  )
}
