import { articles } from '@/lib/data/articles'
import { authors, categories } from '@/lib/data/taxonomy'
import type { Article, ArticleWithMeta, Category, CategorySlug } from '@/lib/types'

// Data-access layer. Swap these implementations for CMS or database queries
// without touching the UI; every function is async for that reason.

const WORDS_PER_MINUTE = 220

function readingTime(article: Article) {
  const text = [article.intro, ...article.sections.flatMap((s) => s.paragraphs)].join(' ')
  return Math.max(1, Math.round(text.split(/\s+/).length / WORDS_PER_MINUTE) + 1)
}

function withMeta(article: Article): ArticleWithMeta {
  const author = authors.find((a) => a.id === article.authorId) ?? authors[0]
  const categoryInfo = categories.find((c) => c.slug === article.category) ?? categories[0]
  return { ...article, author, categoryInfo, readingTime: readingTime(article) }
}

const sorted = [...articles]
  .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt))
  .map(withMeta)

export async function getAllArticles() {
  return sorted
}

export async function getArticleBySlug(slug: string) {
  return sorted.find((a) => a.slug === slug) ?? null
}

export async function getFeaturedArticles() {
  return sorted.filter((a) => a.featured)
}

export async function getEditorsPicks() {
  return sorted.filter((a) => a.editorsPick)
}

export async function getBreakingArticles() {
  const breaking = sorted.filter((a) => a.breaking)
  return [...breaking, ...sorted.filter((a) => !a.breaking)].slice(0, 7)
}

export async function getTrendingArticles(limit = 5) {
  return sorted
    .filter((a) => a.trendingRank)
    .sort((a, b) => (a.trendingRank ?? 0) - (b.trendingRank ?? 0))
    .slice(0, limit)
}

export async function getArticlesByCategory(slug: CategorySlug) {
  return sorted.filter((a) => a.category === slug)
}

export async function getRelatedArticles(article: ArticleWithMeta, limit = 3) {
  const scored = sorted
    .filter((a) => a.slug !== article.slug)
    .map((a) => ({
      a,
      score:
        (a.category === article.category ? 3 : 0) +
        a.tags.filter((t) => article.tags.includes(t)).length,
    }))
    .sort((x, y) => y.score - x.score)
  return scored.slice(0, limit).map((s) => s.a)
}

export async function getAdjacentArticles(slug: string) {
  const index = sorted.findIndex((a) => a.slug === slug)
  return {
    previous: index > 0 ? sorted[index - 1] : null,
    next: index >= 0 && index < sorted.length - 1 ? sorted[index + 1] : null,
  }
}

export async function searchArticles(query: string, category?: string) {
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean)
  return sorted.filter((a) => {
    if (category && a.category !== category) return false
    if (terms.length === 0) return true
    const haystack = [
      a.title,
      a.subtitle,
      a.excerpt,
      a.author.name,
      a.categoryInfo.name,
      ...a.tags,
      a.intro,
      ...a.sections.flatMap((s) => [s.heading, ...s.paragraphs]),
    ]
      .join(' ')
      .toLowerCase()
    return terms.every((t) => haystack.includes(t))
  })
}

export function getCategories(): Category[] {
  return categories
}

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug) ?? null
}

export function formatDate(iso: string, style: 'long' | 'short' = 'long') {
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: style === 'long' ? 'long' : 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(iso))
}
