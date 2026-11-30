import { Link } from '@tanstack/react-router'

import { legalNav, siteDescription, siteName, topics } from '@/lib/site'
import { LogoMark } from './icons'

export function SiteFooter() {
  const year = new Date().getUTCFullYear()
  return (
    <footer className="grain relative mt-24 bg-navy-950 text-white/75">
      <div className="container-page grid gap-12 py-16 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <Link to="/" className="inline-flex items-center gap-3 rounded-lg">
            <LogoMark className="h-9 w-9" />
            <span className="font-display text-xl font-semibold text-white">
              {siteName}
            </span>
          </Link>
          <p className="mt-4 max-w-sm text-[15px] leading-relaxed">
            {siteDescription}
          </p>
          <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-teal-300/30 px-3 py-1.5 text-xs font-semibold tracking-wide text-teal-200">
            <span
              aria-hidden="true"
              className="grid h-5 w-5 place-items-center rounded-full bg-teal-300 text-[10px] font-bold text-navy-950"
            >
              18
            </span>
            For adults aged 18 and over
          </p>
        </div>

        <nav aria-label="Topics">
          <h2 className="eyebrow font-sans text-teal-300">Topics</h2>
          <ul className="mt-4 grid gap-1">
            {topics.map((topic) => (
              <li key={topic.slug}>
                <Link
                  to="/topics/$slug"
                  params={{ slug: topic.slug }}
                  className="inline-flex min-h-10 items-center hover:text-white"
                >
                  {topic.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Information">
          <h2 className="eyebrow font-sans text-teal-300">Information</h2>
          <ul className="mt-4 grid gap-1">
            {legalNav.map(({ label, ...link }) => (
              <li key={label}>
                <Link
                  {...link}
                  className="inline-flex min-h-10 items-center hover:text-white"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-3 py-6 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteName}. Independent editorial content.
          </p>
          <p className="max-w-xl text-white/60">
            Guides are general information, not legal, financial, or
            professional advice. If you feel unsafe, contact local emergency
            services.
          </p>
        </div>
      </div>
    </footer>
  )
}
