import type { MetadataRoute } from 'next'

/**
 * Open to everyone. The AI and search crawlers are also named one by one, so
 * nobody has to infer from `*` that they are welcome — ChatGPT has already
 * sent this studio a paying client. A crawler that finds its own group reads
 * only that group, so each one repeats the /api/ rule.
 */
const NAMED_CRAWLERS = [
  'OAI-SearchBot',
  'ChatGPT-User',
  'GPTBot',
  'PerplexityBot',
  'Perplexity-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'bingbot',
  'Googlebot',
  'Google-Extended',
]

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: '/api/' },
      { userAgent: NAMED_CRAWLERS, allow: '/', disallow: '/api/' },
    ],
    sitemap: 'https://hautppfstudio.com/sitemap.xml',
  }
}
