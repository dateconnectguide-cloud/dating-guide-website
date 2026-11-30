import { Link, createFileRoute } from '@tanstack/react-router'
import { allPosts } from 'content-collections'

import { ArticleCard, ArticleRow, FeatureCard } from '@/components/article-card'
import { ArrowRight, Check, Shield } from '@/components/icons'
import { newestPosts, postsInTopic } from '@/lib/blog'
import {
  imageUrl,
  pageMeta,
  siteDescription,
  siteName,
  topics,
} from '@/lib/site'

export const Route = createFileRoute('/')({
  head: () => {
    const meta = pageMeta({
      title: siteName,
      description: siteDescription,
      path: '/',
    })
    return {
      ...meta,
      meta: [
        ...meta.meta,
        // Google Search Console ownership verification (homepage only)
        {
          name: 'google-site-verification',
          content: '341JI4jnx1CHE9QexLO3eLG91ca5XfefRg7iTbSiAgI',
        },
      ],
    }
  },
  component: HomePage,
})

const promises = [
  'No fabricated reviews or invented testimonials',
  'Every affiliate relationship clearly disclosed',
  'Safety and privacy weighed in every guide',
]

const reviewCriteria = [
  {
    title: 'Safety & moderation',
    text: 'Verification options, reporting and blocking tools, and how quickly a platform responds to abuse.',
  },
  {
    title: 'Privacy',
    text: 'What data is collected, whether it is shared or sold, and how easy it is to delete your account.',
  },
  {
    title: 'Honest pricing',
    text: 'Clear subscription terms, auto-renewal practices, and what free members can actually do.',
  },
  {
    title: 'Real-world fit',
    text: 'Who the platform suits — by goal, age range, region, and relationship style — and who it does not.',
  },
]

function HomePage() {
  const latest = newestPosts(allPosts)
  const featured = latest.find((post) => post.featured) ?? latest[0]
  const recent = latest.filter((post) => post !== featured).slice(0, 4)
  const sections = topics
    .map((topic) => ({ topic, posts: postsInTopic(allPosts, topic.name) }))
    .filter((section) => section.posts.length > 0)

  return (
    <>
      {/* HERO */}
      <section className="grain relative overflow-hidden bg-navy-950 text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/3 -left-40 h-[28rem] w-[28rem] rounded-full bg-teal-400/15 blur-3xl"
        />
        <div className="container-page relative grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1.05fr_1fr] lg:py-24">
          <div>
            <p className="eyebrow rise text-teal-300">
              Independent guides for adults worldwide
            </p>
            <h1 className="rise rise-1 mt-5 text-[2.6rem] leading-[1.04] font-semibold sm:text-6xl">
              Meet people online with{' '}
              <em className="font-normal text-teal-300 italic">clear eyes</em>{' '}
              and a steady heart.
            </h1>
            <p className="rise rise-2 mt-6 max-w-xl text-lg leading-relaxed text-white/75">
              Plain-spoken reviews of dating and chat platforms, thoughtful
              guides to virtual companionship, and practical advice that puts
              your safety first.
            </p>
            <div className="rise rise-3 mt-8 flex flex-wrap gap-3">
              <Link to="/articles" className="btn btn-primary">
                Explore the guides <ArrowRight />
              </Link>
              <Link
                to="/topics/$slug"
                params={{ slug: 'safety-tips' }}
                className="btn btn-ghost"
              >
                <Shield /> Safety essentials
              </Link>
            </div>
            <ul className="rise rise-3 mt-10 grid gap-3 text-[15px] text-white/80">
              {promises.map((promise) => (
                <li key={promise} className="flex items-start gap-3">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-teal-400/15 text-teal-300">
                    <Check width={15} height={15} />
                  </span>
                  {promise}
                </li>
              ))}
            </ul>
          </div>

          <div className="rise rise-2 relative">
            <div className="overflow-hidden rounded-[2rem] border border-white/10 shadow-2xl shadow-black/40">
              <img
                src={imageUrl('/img/hero.png', 960)}
                srcSet={`${imageUrl('/img/hero.png', 640)} 640w, ${imageUrl('/img/hero.png', 960)} 960w, ${imageUrl('/img/hero.png', 1376)} 1376w`}
                sizes="(min-width: 1024px) 560px, 100vw"
                alt="Illustration of two phones connected by a glowing thread of messages"
                width={960}
                height={536}
                fetchPriority="high"
                className="aspect-[16/9] w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 left-4 max-w-[17rem] rounded-2xl bg-white p-4 text-navy-900 shadow-xl sm:-left-6">
              <p className="eyebrow text-teal-700">Before you meet</p>
              <p className="mt-1.5 text-[15px] leading-snug font-medium">
                Video call first, meet in public, and tell a friend where you’ll
                be.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TOPICS */}
      <section aria-labelledby="topics-heading" className="container-page pt-20 sm:pt-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow text-teal-700">What we cover</p>
            <h2 id="topics-heading" className="mt-2 text-3xl font-semibold text-navy-900 sm:text-4xl">
              Five ways to connect, wisely
            </h2>
          </div>
          <Link to="/articles" className="link hidden sm:inline">
            See every article
          </Link>
        </div>
        <ul className="-mx-5 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-6">
          {topics.map((topic, index) => (
            <li
              key={topic.slug}
              className={`w-[78%] shrink-0 snap-start sm:w-auto ${index < 2 ? 'lg:col-span-3' : 'lg:col-span-2'} ${index === 4 ? 'sm:col-span-2 lg:col-span-2' : ''}`}
            >
              <Link
                to="/topics/$slug"
                params={{ slug: topic.slug }}
                className="group relative flex h-full min-h-[17rem] flex-col justify-end overflow-hidden rounded-2xl bg-navy-900 p-6 text-white"
              >
                <img
                  src={imageUrl(topic.image, index < 2 ? 720 : 520)}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  width={720}
                  height={400}
                  className="absolute inset-0 h-full w-full object-cover opacity-70 transition duration-700 group-hover:scale-105 group-hover:opacity-80"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/70 to-transparent"
                />
                <span className="relative">
                  <span className="font-display text-sm text-teal-300">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="mt-1 block font-display text-2xl font-semibold">
                    {topic.name}
                  </span>
                  <span className="mt-2 line-clamp-2 block text-[15px] leading-relaxed text-white/75">
                    {topic.description}
                  </span>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-300">
                    Browse <ArrowRight width={16} height={16} className="transition group-hover:translate-x-1" />
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* LATEST */}
      {featured && (
        <section aria-labelledby="latest-heading" className="container-page pt-20 sm:pt-24">
          <p className="eyebrow text-teal-700">Fresh on the guide</p>
          <h2 id="latest-heading" className="mt-2 text-3xl font-semibold text-navy-900 sm:text-4xl">
            Latest articles
          </h2>
          <div className="mt-8 grid gap-10 lg:grid-cols-[1.6fr_1fr]">
            <FeatureCard post={featured} />
            <div>
              {recent.map((post, index) => (
                <ArticleRow key={post.slug} post={post} index={index} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* REVIEW STANDARDS */}
      <section aria-labelledby="standards-heading" className="mt-24 bg-paper">
        <div className="container-page grid gap-12 py-20 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <p className="eyebrow text-teal-700">How we review</p>
            <h2 id="standards-heading" className="mt-2 text-3xl leading-tight font-semibold text-navy-900 sm:text-4xl">
              The same four questions, every time.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-slate">
              We judge platforms against published criteria rather than hype.
              If we haven’t tested something ourselves, we say so — and we never
              publish star ratings or quotes we can’t stand behind.
            </p>
            <Link
              to="/articles/$slug"
              params={{ slug: 'how-we-review-dating-platforms' }}
              className="link mt-6 inline-block"
            >
              Read our full review method
            </Link>
          </div>
          <ol className="grid gap-4 sm:grid-cols-2">
            {reviewCriteria.map((item, index) => (
              <li key={item.title} className="rounded-2xl border border-mist bg-white p-6">
                <span className="font-display text-3xl font-semibold text-teal-400">
                  {index + 1}
                </span>
                <h3 className="mt-2 text-xl font-semibold text-navy-900">{item.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate">{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ARTICLE SECTIONS BY TOPIC */}
      {sections.map(({ topic, posts }) => (
        <section
          key={topic.slug}
          aria-labelledby={`section-${topic.slug}`}
          className="container-page pt-20"
        >
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-mist pb-5">
            <div>
              <h2 id={`section-${topic.slug}`} className="text-2xl font-semibold text-navy-900 sm:text-3xl">
                {topic.name}
              </h2>
              <p className="mt-2 max-w-2xl text-slate">{topic.description}</p>
            </div>
            <Link
              to="/topics/$slug"
              params={{ slug: topic.slug }}
              className="inline-flex min-h-12 items-center gap-1.5 font-semibold text-teal-700 hover:text-navy-900"
            >
              View all <span className="sr-only">{topic.name} articles</span>
              <ArrowRight width={18} height={18} />
            </Link>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.slice(0, 3).map((post) => (
              <ArticleCard key={post.slug} post={post} />
            ))}
          </div>
        </section>
      ))}

      {/* SAFETY CALLOUT */}
      <section className="container-page pt-24">
        <div className="grid items-center gap-8 overflow-hidden rounded-3xl bg-teal-100 p-8 sm:p-12 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <p className="eyebrow text-teal-700">Safety first</p>
            <h2 className="mt-2 text-3xl leading-tight font-semibold text-navy-900 sm:text-4xl">
              If someone asks for money, it’s time to step back.
            </h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-navy-800/80">
              Romance scams often start with warmth and end with a request for
              help. Learn the patterns so you can enjoy meeting people without
              second-guessing every message.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-start">
            <Link
              to="/articles/$slug"
              params={{ slug: 'recognising-romance-scams' }}
              className="btn btn-dark"
            >
              Spot a romance scam <ArrowRight />
            </Link>
            <Link
              to="/articles/$slug"
              params={{ slug: 'online-dating-safety-essentials' }}
              className="btn border border-navy-900/20 text-navy-900 hover:border-navy-900"
            >
              Safety essentials checklist
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
