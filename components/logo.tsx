import Link from 'next/link'
import { cn } from '@/lib/utils'

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="FactVerse home"
      className={cn('group inline-flex items-baseline font-serif text-2xl font-bold tracking-tight', className)}
    >
      <span>Fact</span>
      <span className="text-highlight">Verse</span>
      <span aria-hidden className="ml-0.5 size-1.5 rounded-full bg-highlight" />
    </Link>
  )
}
