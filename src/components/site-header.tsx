import { Link, useRouterState } from '@tanstack/react-router'
import { useEffect, useState } from 'react'

import { mainNav, siteName, topics } from '@/lib/site'
import { Close, LogoMark, Menu } from './icons'

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const pathname = useRouterState({ select: (s) => s.location.pathname })

  // Close the mobile menu after navigating to a new page.
  useEffect(() => setOpen(false), [pathname])

  // Allow the Escape key to close the mobile menu.
  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-navy-950/95 text-white backdrop-blur supports-[backdrop-filter]:bg-navy-950/85">
      <div className="container-page flex h-16 items-center justify-between gap-4 sm:h-[72px]">
        <Link
          to="/"
          className="flex items-center gap-3 rounded-lg"
          aria-label={`${siteName} — home`}
        >
          <LogoMark className="h-9 w-9 shrink-0" />
          <span className="font-display text-lg leading-none font-semibold tracking-tight sm:text-xl">
            Date <span className="text-teal-300">&amp;</span> Connect
            <span className="ml-1.5 hidden font-sans text-[11px] font-semibold tracking-[0.2em] text-teal-200/80 uppercase min-[400px]:inline">
              Guide
            </span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {mainNav.map(({ label, ...link }) => (
              <li key={label}>
                <Link
                  {...link}
                  className="rounded-full px-4 py-2.5 text-[15px] font-medium text-white/80 transition hover:bg-white/5 hover:text-white"
                  activeProps={{
                    className: 'text-white bg-white/10',
                    'aria-current': 'page',
                  }}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="-mr-2 inline-flex h-12 w-12 items-center justify-center rounded-full text-white hover:bg-white/10 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          {open ? <Close width={24} height={24} /> : <Menu width={24} height={24} />}
        </button>
      </div>

      {open && (
        <div
          id="mobile-menu"
          className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-white/10 bg-navy-950 md:hidden"
        >
          <nav aria-label="Mobile" className="container-page py-4">
            <ul className="grid gap-1">
              {mainNav.map(({ label, ...link }) => (
                <li key={label}>
                  <Link
                    {...link}
                    className="flex min-h-12 items-center rounded-xl px-3 text-lg font-medium text-white/90 hover:bg-white/5"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="eyebrow mt-6 mb-2 px-3 text-teal-300">Topics</p>
            <ul className="grid gap-1 pb-4">
              {topics.map((topic) => (
                <li key={topic.slug}>
                  <Link
                    to="/topics/$slug"
                    params={{ slug: topic.slug }}
                    className="flex min-h-12 items-center rounded-xl px-3 text-[15px] text-white/75 hover:bg-white/5 hover:text-white"
                  >
                    {topic.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      )}
    </header>
  )
}
