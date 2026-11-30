import { Link } from '@tanstack/react-router'
import type { Post } from 'content-collections'

import { formatDate } from '@/lib/blog'
import { findTopicByName, imageUrl } from '@/lib/site'
import { ArrowRight, Clock } from './icons'

/** Small label linking to a topic page. Unknown topic names show as plain text. */
export function TopicBadge({
  name,
  tone = 'light',
}: {
  name: string
  tone?: 'light' | 'dark'
}) {
  const topic = findTopicByName(name)
  const className =
    tone === 'dark'
      ? 'inline-flex items-center rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-teal-200 hover:bg-white/15'
      : 'inline-flex items-center rounded-full bg-teal-100 px-3 py-1 text-xs font-semibold text-teal-700 hover:bg-teal-200'
  if (!topic) return <span className={className}>{name}</span>
  return (
    <Link to="/topics/$slug" params={{ slug: topic.slug }} className={className}>
      {topic.short}
    </Link>
  )
}

function cover(post: Post) {
  return post.image ?? findTopicByName(post.categories[0] ?? '')?.image
}

export function PostMeta({ post, className = '' }: { post: Post; className?: string }) {
  return (
    <p className={`flex flex-wrap items-center gap-x-3 gap-y-1 text-sm ${className}`}>
      <time dateTime={post.date}>{formatDate(post.date)}</time>
      <span aria-hidden="true">·</span>
      <span className="inline-flex items-center gap-1">
        <Clock width={15} height={15} />
        {post.readingMinutes} min read
      </span>
    </p>
  )
}

/** Standard article card used in grids and lists. */
export function ArticleCard({
  post,
  headingLevel = 3,
}: {
  post: Post
  headingLevel?: 2 | 3
}) {
  const image = cover(post)
  const Heading = headingLevel === 2 ? 'h2' : 'h3'
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-mist bg-white transition duration-300 hover:-translate-y-0.5 hover:border-teal-200 hover:shadow-[0_18px_40px_-24px_rgba(15,31,61,0.45)]">
      {image && (
        <div className="aspect-[16/9] overflow-hidden bg-navy-900">
          <img
            src={imageUrl(image, 640)}
            alt=""
            loading="lazy"
            decoding="async"
            width={640}
            height={360}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="relative z-10 flex flex-wrap gap-2">
          {post.categories.slice(0, 2).map((name) => (
            <TopicBadge key={name} name={name} />
          ))}
        </div>
        <Heading className="mt-3 text-xl leading-snug font-semibold text-navy-900">
          <Link
            to="/articles/$slug"
            params={{ slug: post.slug }}
            className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none group-focus-within:underline"
          >
            {post.title}
          </Link>
        </Heading>
        <p className="mt-2 line-clamp-3 text-[15px] leading-relaxed text-slate">
          {post.summary}
        </p>
        <PostMeta post={post} className="mt-auto pt-5 text-slate/90" />
      </div>
    </article>
  )
}

/** Large split card for a highlighted article. */
export function FeatureCard({ post }: { post: Post }) {
  const image = cover(post)
  return (
    <article className="group relative grid overflow-hidden rounded-3xl bg-navy-900 text-white md:grid-cols-[1.1fr_1fr]">
      {image && (
        <div className="aspect-[16/10] overflow-hidden md:aspect-auto">
          <img
            src={imageUrl(image, 900)}
            alt=""
            loading="lazy"
            decoding="async"
            width={900}
            height={560}
            className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"
          />
        </div>
      )}
      <div className="flex flex-col justify-center p-6 sm:p-10">
        <p className="eyebrow text-teal-300">Editor’s pick</p>
        <h3 className="mt-3 text-2xl leading-tight font-semibold sm:text-3xl">
          <Link
            to="/articles/$slug"
            params={{ slug: post.slug }}
            className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
          >
            {post.title}
          </Link>
        </h3>
        <p className="mt-4 leading-relaxed text-white/75">{post.summary}</p>
        <PostMeta post={post} className="mt-6 text-white/60" />
        <span className="mt-6 inline-flex items-center gap-2 font-semibold text-teal-300">
          Read the guide
          <ArrowRight className="transition group-hover:translate-x-1" />
        </span>
      </div>
    </article>
  )
}

/** Compact text-only row for side lists. */
export function ArticleRow({ post, index }: { post: Post; index?: number }) {
  return (
    <article className="group relative flex gap-4 border-b border-mist py-5 last:border-b-0">
      {index !== undefined && (
        <span
          aria-hidden="true"
          className="font-display text-3xl leading-none font-semibold text-teal-400/70"
        >
          {String(index + 1).padStart(2, '0')}
        </span>
      )}
      <div>
        <h3 className="text-lg leading-snug font-semibold text-navy-900 group-hover:text-teal-700">
          <Link
            to="/articles/$slug"
            params={{ slug: post.slug }}
            className="after:absolute after:inset-0 after:content-['']"
          >
            {post.title}
          </Link>
        </h3>
        <PostMeta post={post} className="mt-1.5 text-slate" />
      </div>
    </article>
  )
}
