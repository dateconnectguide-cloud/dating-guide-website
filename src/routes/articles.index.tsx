import { Link, createFileRoute } from '@tanstack/react-router'
import { allPosts } from 'content-collections'
import { useMemo, useState } from 'react'

import { ArticleCard } from '@/components/article-card'
import { Search } from '@/components/icons'
import { PageHero } from '@/components/page-hero'
import { newestPosts } from '@/lib/blog'
import { pageMeta, topics } from '@/lib/site'

export const Route = createFileRoute('/articles/')({
  head: () =>
    pageMeta({
      title: 'All Articles: Dating Reviews, Advice & Safety Guides',
      description:
        'Browse every Date & Connect Guide article — dating platform reviews, chat platform comparisons, virtual companionship guides, dating advice and safety tips.',
      path: '/articles',
    }),
  component: ArticlesPage,
})

function ArticlesPage() {
  const [query, setQuery] = useState('')
  const posts = useMemo(() => newestPosts(allPosts), [])
  const filtered = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean)
    if (!words.length) return posts
    return posts.filter((post) => {
      const text =
        `${post.title} ${post.summary} ${post.categories.join(' ')}`.toLowerCase()
      return words.every((word) => text.includes(word))
    })
  }, [posts, query])

  return (
    <>
      <PageHero
        eyebrow="The library"
        title="All articles"
        intro="Reviews, comparisons, and practical guides for meeting people online — written to help you decide for yourself."
      >
        <form
          role="search"
          className="rise rise-3 mt-8 max-w-xl"
          onSubmit={(event) => event.preventDefault()}
        >
          <label htmlFor="article-search" className="sr-only">
            Search articles
          </label>
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-navy-600" />
            <input
              id="article-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search, e.g. scams, profile, video chat"
              className="h-14 w-full rounded-full border-0 bg-white pr-5 pl-12 text-base text-navy-900 placeholder:text-slate/70 focus:ring-4 focus:ring-teal-300/50 focus:outline-none"
            />
          </div>
        </form>
      </PageHero>

      <div className="container-page pt-10">
        <nav aria-label="Topics">
          <ul className="flex flex-wrap gap-2">
            {topics.map((topic) => (
              <li key={topic.slug}>
                <Link
                  to="/topics/$slug"
                  params={{ slug: topic.slug }}
                  className="inline-flex min-h-11 items-center rounded-full border border-mist px-4 text-sm font-medium text-navy-800 hover:border-teal-400 hover:bg-teal-100"
                >
                  {topic.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <p className="mt-8 text-sm text-slate" role="status" aria-live="polite">
          {query
            ? `${filtered.length} ${filtered.length === 1 ? 'article' : 'articles'} matching “${query}”`
            : `${posts.length} articles`}
        </p>

        {filtered.length ? (
          <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((post) => (
              <ArticleCard key={post.slug} post={post} headingLevel={2} />
            ))}
          </div>
        ) : (
          <div className="mt-6 rounded-2xl border border-dashed border-mist bg-paper p-10 text-center">
            <p className="font-display text-2xl text-navy-900">
              Nothing matches that search yet
            </p>
            <p className="mt-2 text-slate">
              Try a broader word, or browse a topic above.
            </p>
            <button
              type="button"
              onClick={() => setQuery('')}
              className="btn btn-dark mt-6"
            >
              Clear search
            </button>
          </div>
        )}
      </div>
    </>
  )
}
