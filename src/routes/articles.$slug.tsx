import { Link, createFileRoute } from '@tanstack/react-router'
import { allPosts } from 'content-collections'

import { ArticleCard, PostMeta, TopicBadge } from '@/components/article-card'
import { Shield } from '@/components/icons'
import { findPost, formatDate, relatedPosts } from '@/lib/blog'
import {
  findTopicByName,
  imageUrl,
  pageMeta,
  siteName,
  siteUrl,
} from '@/lib/site'
import { proseGuide } from '@/lib/ui'

export const Route = createFileRoute('/articles/$slug')({
  loader: ({ params }) => findPost(allPosts, params.slug),
  head: ({ loaderData: post }) => {
    if (!post) return {}
    const base = pageMeta({
      title: post.title,
      description: post.summary,
      path: `/articles/${post.slug}`,
      type: 'article',
    })
    return {
      ...base,
      meta: [
        ...base.meta,
        { property: 'article:published_time', content: `${post.date}T00:00:00Z` },
        ...post.categories.map((category) => ({
          property: 'article:tag',
          content: category,
        })),
      ],
      scripts: [
        {
          type: 'application/ld+json',
          children: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: post.title,
            description: post.summary,
            datePublished: post.date,
            dateModified: post.updated ?? post.date,
            author: { '@type': 'Organization', name: `${siteName} editorial team` },
            publisher: { '@type': 'Organization', name: siteName },
            mainEntityOfPage: `${siteUrl}/articles/${post.slug}`,
          }),
        },
      ],
    }
  },
  component: ArticlePage,
})

function ArticlePage() {
  const post = Route.useLoaderData()
  const related = relatedPosts(allPosts, post)
  const topic = findTopicByName(post.categories[0] ?? '')
  const image = post.image ?? topic?.image

  return (
    <article>
      <header className="grain relative overflow-hidden bg-navy-900 text-white">
        <div className="container-page relative py-12 sm:py-16">
          <nav aria-label="Breadcrumb" className="text-sm text-white/65">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link to="/" className="hover:text-white">Home</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link to="/articles" className="hover:text-white">Articles</Link>
              </li>
              {topic && (
                <>
                  <li aria-hidden="true">/</li>
                  <li>
                    <Link
                      to="/topics/$slug"
                      params={{ slug: topic.slug }}
                      className="hover:text-white"
                    >
                      {topic.name}
                    </Link>
                  </li>
                </>
              )}
            </ol>
          </nav>
          <div className="mt-8 flex flex-wrap gap-2">
            {post.categories.map((name) => (
              <TopicBadge key={name} name={name} tone="dark" />
            ))}
          </div>
          <h1 className="rise mt-4 max-w-4xl text-4xl leading-[1.08] font-semibold sm:text-5xl">
            {post.title}
          </h1>
          <p className="rise rise-1 mt-5 max-w-3xl text-lg leading-relaxed text-white/75 sm:text-xl">
            {post.summary}
          </p>
          <div className="rise rise-2 mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-white/65">
            <span className="text-sm">By the {siteName} editorial team</span>
            <PostMeta post={post} />
            {post.updated && (
              <span className="text-sm">
                Updated <time dateTime={post.updated}>{formatDate(post.updated)}</time>
              </span>
            )}
          </div>
        </div>
      </header>

      <div className="container-page grid gap-12 pt-10 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-16">
        <div className="min-w-0">
          {image && (
            <img
              src={imageUrl(image, 960)}
              srcSet={`${imageUrl(image, 640)} 640w, ${imageUrl(image, 960)} 960w`}
              sizes="(min-width: 1024px) 760px, 100vw"
              alt={post.imageAlt ?? ''}
              width={960}
              height={540}
              className="mb-10 aspect-[16/9] w-full rounded-2xl object-cover"
            />
          )}
          <div
            className={`${proseGuide} max-w-[70ch]`}
            dangerouslySetInnerHTML={{ __html: post.html }}
          />
          <aside className="mt-12 max-w-[70ch] rounded-2xl border border-mist bg-paper p-6 text-[15px] leading-relaxed text-slate">
            <p className="font-semibold text-navy-900">Editorial note</p>
            <p className="mt-1">
              This article is general information written by our editorial
              team. It is not legal, financial or professional advice. Platform
              features and prices change, so please check details on the
              official website before signing up. Read our{' '}
              <Link to="/affiliate-disclosure" className="link">
                affiliate disclosure
              </Link>
              .
            </p>
          </aside>
        </div>

        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-2xl bg-navy-900 p-6 text-white">
            <Shield className="text-teal-300" width={28} height={28} />
            <p className="mt-3 font-display text-xl font-semibold">
              Quick safety check
            </p>
            <ul className="mt-3 grid gap-2 text-[15px] text-white/80">
              <li>Never send money or gift cards to someone you haven’t met.</li>
              <li>Keep chats on the platform until you trust the person.</li>
              <li>Meet in public and share your plans with a friend.</li>
            </ul>
            <Link
              to="/articles/$slug"
              params={{ slug: 'online-dating-safety-essentials' }}
              className="mt-5 inline-block font-semibold text-teal-300 underline underline-offset-4"
            >
              Full safety guide
            </Link>
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="related-heading" className="container-page pt-20">
          <h2 id="related-heading" className="text-2xl font-semibold text-navy-900 sm:text-3xl">
            Keep reading
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <ArticleCard key={item.slug} post={item} />
            ))}
          </div>
        </section>
      )}
    </article>
  )
}
