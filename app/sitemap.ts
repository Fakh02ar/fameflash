import type { MetadataRoute } from 'next'
import { getAllArticles, getCategories } from '@/lib/articles'
import { siteConfig } from '@/lib/site'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const articles = await getAllArticles()
  const base = siteConfig.url
  const staticPages = ['', '/discover', '/about', '/contact', '/privacy', '/terms', '/disclaimer'].map((p) => ({
    url: `${base}${p}`,
    changeFrequency: p === '' ? ('hourly' as const) : ('monthly' as const),
    priority: p === '' ? 1 : 0.4,
  }))
  return [
    ...staticPages,
    ...getCategories().map((c) => ({ url: `${base}/category/${c.slug}`, changeFrequency: 'daily' as const, priority: 0.7 })),
    ...articles.map((a) => ({ url: `${base}/article/${a.slug}`, lastModified: a.publishedAt, priority: 0.8 })),
  ]
}
