import { defineCollection, defineConfig } from '@content-collections/core'
import {
  assertUniqueSlugs,
  pageSchema,
  postSchema,
  readingMinutes,
  renderMarkdown,
  resolvePostSlug,
} from './src/lib/post-content'

// Articles: one Markdown file per article in content/posts/
const posts = defineCollection({
  name: 'posts',
  directory: 'content/posts',
  include: '**/*.md',
  schema: postSchema,
  transform: async (doc) => {
    return {
      ...doc,
      slug: resolvePostSlug(doc.slug, doc._meta.path),
      categories: [...new Set(doc.categories)],
      image:
        doc.image &&
        !doc.image.startsWith('/') &&
        !doc.image.startsWith('https://')
          ? `/${doc.image}`
          : doc.image,
      readingMinutes: readingMinutes(doc.content),
      html: renderMarkdown(doc.content),
    }
  },
  onSuccess: (documents) => assertUniqueSlugs(documents),
})

// Information pages: About, Privacy Policy, Affiliate Disclosure, Contact intro
const pages = defineCollection({
  name: 'pages',
  directory: 'content/pages',
  include: '*.md',
  schema: pageSchema,
  transform: async (doc) => {
    return {
      ...doc,
      key: doc._meta.path,
      html: renderMarkdown(doc.content),
    }
  },
})

export default defineConfig({
  content: [posts, pages],
})
