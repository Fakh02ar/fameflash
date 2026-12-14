import { TrendingUp } from 'lucide-react'
import { ArticleRow } from '@/components/article-card'
import type { ArticleWithMeta } from '@/lib/types'

export function TrendingList({ articles, title = 'Trending now' }: { articles: ArticleWithMeta[]; title?: string }) {
  return (
    <section aria-labelledby="trending-heading" className="flex flex-col">
      <div className="mb-6 flex items-center gap-2 border-b-2 border-foreground pb-3">
        <TrendingUp className="size-5 text-highlight" aria-hidden />
        <h2 id="trending-heading" className="font-serif text-2xl font-bold tracking-tight">
          {title}
        </h2>
      </div>
      <ol className="flex flex-col">
        {articles.map((article, i) => (
          <li key={article.slug} className="border-b py-4 first:pt-0 last:border-b-0">
            <ArticleRow article={article} index={i + 1} />
          </li>
        ))}
      </ol>
    </section>
  )
}
