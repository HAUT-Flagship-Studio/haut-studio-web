import type { MetadataRoute } from 'next'
import { BLOG_ARTICLES } from '@/lib/data'
import { MAKE_PAGES } from '@/lib/makes'
import { isoMonth } from '@/lib/dates'

const BASE_URL = 'https://hautppfstudio.com'

/*
 * lastModified only where it comes from real content: an article's own date.
 * Pages get none — a build timestamp on every URL is discarded by Google, and
 * an absent field is worth more than a discarded one. Changes are announced
 * to Bing by scripts/indexnow.mjs instead.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/`, changeFrequency: 'weekly', priority: 1 },
    { url: `${BASE_URL}/ppf`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE_URL}/ceramic`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE_URL}/window-tint`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE_URL}/our-process`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/service-area`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/about`, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/book`, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/reviews`, changeFrequency: 'weekly', priority: 0.6 },
    { url: `${BASE_URL}/blog`, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${BASE_URL}/privacy`, changeFrequency: 'yearly', priority: 0.2 },
    { url: `${BASE_URL}/terms`, changeFrequency: 'yearly', priority: 0.2 },
  ]

  const blogRoutes: MetadataRoute.Sitemap = BLOG_ARTICLES.map((post) => ({
    url: `${BASE_URL}/blog/${post.slug}`,
    lastModified: isoMonth(post.date),
    changeFrequency: 'monthly',
    priority: 0.5,
  }))

  const makeRoutes: MetadataRoute.Sitemap = MAKE_PAGES.map((page) => ({
    url: `${BASE_URL}/ppf/${page.slug}`,
    changeFrequency: 'monthly',
    priority: 0.8,
  }))

  return [...staticRoutes, ...makeRoutes, ...blogRoutes]
}
