'use client'

import { useState } from 'react'
import { ArticleCard } from '@/components/article-card'
import type { ArticleWithMeta } from '@/lib/types'
import { cn } from '@/lib/utils'

export function ArticleGrid({
  articles,
  pageSize = 6,
  columns = 'three',
  emptyMessage = 'No articles found.',
}: {
  articles: ArticleWithMeta[]
  pageSize?: number
  columns?: 'two' | 'three'
  emptyMessage?: string
}) {
  const [visible, setVisible] = useState(pageSize)
  const shown = articles.slice(0, visible)
  const remaining = articles.length - shown.length

  if (articles.length === 0) {
    return <p className="rounded-md border border-dashed py-16 text-center text-muted-foreground">{emptyMessage}</p>
  }

  return (
    <div className="flex flex-col gap-10">
      <ul
        className={cn(
          'grid gap-x-8 gap-y-12 sm:grid-cols-2',
          columns === 'three' && 'lg:grid-cols-3',
        )}
      >
        {shown.map((article) => (
          <li key={article.slug} className="flex animate-in fade-in slide-in-from-bottom-2 duration-500">
            <ArticleCard
              article={article}
              sizes={columns === 'three' ? '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw' : '(min-width: 640px) 33vw, 100vw'}
            />
          </li>
        ))}
      </ul>
      <div className="flex flex-col items-center gap-2">
        {remaining > 0 ? (
          <button
            type="button"
            onClick={() => setVisible((v) => v + pageSize)}
            className="h-11 rounded-md border-2 border-foreground px-8 text-sm font-semibold transition-colors hover:bg-foreground hover:text-background"
          >
            Load more stories
          </button>
        ) : (
          <p className="text-sm text-muted-foreground">{"You're all caught up."}</p>
        )}
        <p className="text-xs text-muted-foreground" aria-live="polite">
          Showing {shown.length} of {articles.length}
        </p>
      </div>
    </div>
  )
}
