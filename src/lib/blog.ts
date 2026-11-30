import { notFound } from '@tanstack/react-router'

type PostSummary = { slug: string; date: string; categories: string[] }

export function newestPosts<T extends PostSummary>(posts: readonly T[]) {
  return [...posts].sort(
    (a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug),
  )
}

export function getCategories(posts: readonly PostSummary[]) {
  return [...new Set(posts.flatMap((post) => post.categories))].sort((a, b) =>
    a.localeCompare(b),
  )
}

export function findPost<T extends PostSummary>(
  posts: readonly T[],
  slug: string,
) {
  const post = posts.find((post) => post.slug === slug)
  if (!post) throw notFound()
  return post
}

export function formatDate(date: string) {
  return new Intl.DateTimeFormat('en', {
    dateStyle: 'long',
    timeZone: 'UTC',
  }).format(new Date(`${date}T00:00:00Z`))
}

/** Articles filed under a topic name, newest first. */
export function postsInTopic<T extends PostSummary>(
  posts: readonly T[],
  topicName: string,
) {
  return newestPosts(posts.filter((post) => post.categories.includes(topicName)))
}

/** Up to `limit` other articles that share a topic with the given one. */
export function relatedPosts<T extends PostSummary>(
  posts: readonly T[],
  current: T,
  limit = 3,
) {
  const others = newestPosts(posts.filter((post) => post.slug !== current.slug))
  const shared = others.filter((post) =>
    post.categories.some((category) => current.categories.includes(category)),
  )
  const rest = others.filter((post) => !shared.includes(post))
  return [...shared, ...rest].slice(0, limit)
}

/** Finds an information page by its file name (for example "about"). */
export function findPage<T extends { key: string }>(
  pages: readonly T[],
  key: string,
) {
  const page = pages.find((page) => page.key === key)
  if (!page) throw notFound()
  return page
}
