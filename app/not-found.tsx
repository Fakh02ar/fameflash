import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center gap-6 px-4 py-28 text-center">
      <p className="text-xs font-bold uppercase tracking-widest text-highlight">Error 404</p>
      <h1 className="font-serif text-4xl font-bold tracking-tight text-balance md:text-5xl">This story could not be found.</h1>
      <p className="leading-relaxed text-muted-foreground">It may have been moved or the link may be mistyped. Try searching, or head back to the front page.</p>
      <div className="flex flex-wrap justify-center gap-3">
        <Link href="/" className="h-11 rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground">Front page</Link>
        <Link href="/search" className="h-11 rounded-md border-2 border-foreground px-6 py-2.5 text-sm font-semibold">Search stories</Link>
      </div>
    </div>
  )
}
