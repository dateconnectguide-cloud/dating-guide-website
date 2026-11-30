import { Link, createFileRoute, notFound } from '@tanstack/react-router'
import { allPosts } from 'content-collections'

import { ArticleCard } from '@/components/article-card'
import { PageHero } from '@/components/page-hero'
import { postsInTopic } from '@/lib/blog'
import { findTopicBySlug, pageMeta, topics } from '@/lib/site'

export const Route = createFileRoute('/topics/$slug')({
  loader: ({ params }) => {
    const topic = findTopicBySlug(params.slug)
    if (!topic) throw notFound()
    return { topic, posts: postsInTopic(allPosts, topic.name) }
  },
  head: ({ loaderData }) =>
    loaderData
      ? pageMeta({
          title: loaderData.topic.name,
          description: loaderData.topic.description,
          path: `/topics/${loaderData.topic.slug}`,
        })
      : {},
  component: TopicPage,
})

function TopicPage() {
  const { topic, posts } = Route.useLoaderData()
  return (
    <>
      <PageHero eyebrow="Topic" title={topic.name} intro={topic.description} />
      <div className="container-page pt-10">
        <nav aria-label="Other topics">
          <ul className="flex flex-wrap gap-2">
            {topics.map((item) => (
              <li key={item.slug}>
                <Link
                  to="/topics/$slug"
                  params={{ slug: item.slug }}
                  aria-current={item.slug === topic.slug ? 'page' : undefined}
                  className="inline-flex min-h-11 items-center rounded-full border border-mist px-4 text-sm font-medium text-navy-800 hover:border-teal-400 hover:bg-teal-100 aria-[current=page]:border-navy-900 aria-[current=page]:bg-navy-900 aria-[current=page]:text-white"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {posts.length ? (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <ArticleCard key={post.slug} post={post} headingLevel={2} />
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-2xl border border-dashed border-mist bg-paper p-10 text-center">
            <p className="font-display text-2xl text-navy-900">
              New {topic.name.toLowerCase()} articles are on the way
            </p>
            <p className="mt-2 text-slate">
              In the meantime, browse the full library.
            </p>
            <Link to="/articles" className="btn btn-dark mt-6">
              All articles
            </Link>
          </div>
        )}
      </div>
    </>
  )
}
