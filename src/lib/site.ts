import { linkOptions } from '@tanstack/react-router'

/**
 * SITE SETTINGS — the easiest place to update the website.
 *
 * Change the text below and save. Everything that shows the site name,
 * tagline, menu, or topic descriptions reads from this file.
 */

export const siteName = 'Date & Connect Guide'

export const siteTagline = 'Honest guidance for dating and connecting online'

export const siteDescription =
  'Independent online dating platform reviews, adult chat platform comparisons, virtual companionship guides, dating advice, and practical safety tips for adults worldwide.'

/** The public web address of the site, without a trailing slash. Used for SEO. */
export const siteUrl = 'https://dating-guide-website.netlify.app'

/**
 * Public contact email shown on the Contact page. Leave as an empty string
 * ('') to show only the contact form.
 */
export const contactEmail = ''

/** The date the legal pages (Privacy Policy, Affiliate Disclosure) were last updated. */
export const legalLastUpdated = '2026-11-28'

/** Main menu links shown at the top of every page. */
export const mainNav = linkOptions([
  { label: 'All articles', to: '/articles' },
  { label: 'Safety', to: '/topics/$slug', params: { slug: 'safety-tips' } },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
])

/** Footer links to the site's information pages. */
export const legalNav = linkOptions([
  { label: 'About Us', to: '/about' },
  { label: 'Contact', to: '/contact' },
  { label: 'Privacy Policy', to: '/privacy-policy' },
  { label: 'Affiliate Disclosure', to: '/affiliate-disclosure' },
])

/**
 * TOPICS
 *
 * Each article belongs to one or more topics. In an article's frontmatter,
 * write the topic `name` exactly as it appears here, for example:
 *
 *   categories:
 *     - Safety Tips
 *
 * `slug` is the web address of the topic page (/topics/<slug>).
 * `image` is a file inside the /public/img folder.
 */
export const topics = [
  {
    slug: 'dating-platform-reviews',
    name: 'Dating Platform Reviews',
    short: 'Reviews',
    description:
      'Clear, criteria-based reviews of online dating platforms: what they cost, how they protect members, and who they suit.',
    image: '/img/topic-reviews.png',
  },
  {
    slug: 'chat-platform-comparisons',
    name: 'Chat Platform Comparisons',
    short: 'Chat comparisons',
    description:
      'Side-by-side comparisons of adult chat platforms — text, voice, video, and interest-based rooms — with moderation and privacy in focus.',
    image: '/img/topic-chat.png',
  },
  {
    slug: 'virtual-companionship',
    name: 'Virtual Companionship',
    short: 'Companionship',
    description:
      'Guides to companion apps, online communities, and long-distance connection, with an honest look at the benefits and the limits.',
    image: '/img/topic-companionship.png',
  },
  {
    slug: 'dating-advice',
    name: 'Dating Advice',
    short: 'Advice',
    description:
      'Practical, respectful advice for profiles, first messages, video dates, and moving from online to in-person.',
    image: '/img/topic-advice.png',
  },
  {
    slug: 'safety-tips',
    name: 'Safety Tips',
    short: 'Safety',
    description:
      'How to protect your identity, money, and wellbeing — from spotting romance scams to planning a safe first meeting.',
    image: '/img/topic-safety.png',
  },
] as const

export type Topic = (typeof topics)[number]

export function findTopicByName(name: string): Topic | undefined {
  return topics.find((topic) => topic.name === name)
}

export function findTopicBySlug(slug: string): Topic | undefined {
  return topics.find((topic) => topic.slug === slug)
}

/** Builds an optimized, resized image URL through the Netlify Image CDN. */
export function imageUrl(src: string, width: number) {
  if (!src.startsWith('/')) return src
  return `/.netlify/images?url=${encodeURIComponent(src)}&w=${width}&fm=webp&q=75`
}

/** Builds page metadata (title, description, social and canonical tags). */
export function pageMeta({
  title,
  description,
  path,
  type = 'website',
}: {
  title: string
  description: string
  path: string
  type?: 'website' | 'article'
}) {
  const fullTitle = title === siteName ? siteName : `${title} | ${siteName}`
  const url = `${siteUrl}${path}`
  return {
    meta: [
      { title: fullTitle },
      { name: 'description', content: description },
      { property: 'og:title', content: fullTitle },
      { property: 'og:description', content: description },
      { property: 'og:type', content: type },
      { property: 'og:url', content: url },
      { property: 'og:site_name', content: siteName },
      {
        property: 'og:image',
        content: `${siteUrl}/.netlify/images?url=/img/hero.png&w=1200&fm=jpg`,
      },
    ],
    links: [{ rel: 'canonical', href: url }],
  }
}
