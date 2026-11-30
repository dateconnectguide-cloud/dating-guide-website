import type { ReactNode } from 'react'

/** Navy title band used at the top of inner pages. */
export function PageHero({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow?: string
  title: string
  intro?: string
  children?: ReactNode
}) {
  return (
    <section className="grain relative overflow-hidden bg-navy-900 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -right-24 h-80 w-80 rounded-full bg-teal-400/20 blur-3xl"
      />
      <div className="container-page relative py-14 sm:py-20">
        {eyebrow && <p className="eyebrow rise text-teal-300">{eyebrow}</p>}
        <h1 className="rise rise-1 mt-3 max-w-3xl text-4xl leading-[1.08] font-semibold sm:text-5xl">
          {title}
        </h1>
        {intro && (
          <p className="rise rise-2 mt-5 max-w-2xl text-lg leading-relaxed text-white/75">
            {intro}
          </p>
        )}
        {children}
      </div>
    </section>
  )
}
