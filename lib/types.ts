export type CategorySlug =
  | 'world'
  | 'war'
  | 'technology'
  | 'science'
  | 'business'
  | 'health'
  | 'history'
  | 'facts'
  | 'entertainment'

export interface Category {
  slug: CategorySlug
  name: string
  shortName: string
  description: string
}

export interface Author {
  id: string
  name: string
  role: string
  bio: string
  initials: string
}

export interface ArticleSection {
  id: string
  heading: string
  paragraphs: string[]
}

export interface Article {
  slug: string
  title: string
  subtitle: string
  excerpt: string
  category: CategorySlug
  authorId: string
  publishedAt: string
  image: string
  imageAlt: string
  imageCaption: string
  tags: string[]
  intro: string
  sections: ArticleSection[]
  featured?: boolean
  editorsPick?: boolean
  breaking?: boolean
  trendingRank?: number
}

export interface ArticleWithMeta extends Article {
  author: Author
  categoryInfo: Category
  readingTime: number
}
