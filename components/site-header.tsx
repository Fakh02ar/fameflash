'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { Menu, Moon, Search, Sun, X } from 'lucide-react'
import { useTheme } from 'next-themes'
import { Logo } from '@/components/logo'
import { footerNav, mainNav } from '@/lib/site'
import { cn } from '@/lib/utils'

function isActive(pathname: string, href: string) {
  return href === '/' ? pathname === '/' : pathname.startsWith(href)
}

function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
      className="inline-flex size-10 items-center justify-center rounded-md text-foreground transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2"
      aria-label="Toggle dark mode"
    >
      <Moon className="size-5 dark:hidden" aria-hidden />
      <Sun className="hidden size-5 dark:block" aria-hidden />
    </button>
  )
}

export function SiteHeader() {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const searchInput = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (searchOpen) searchInput.current?.focus()
  }, [searchOpen])

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setMenuOpen(false)
        setSearchOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const today = new Intl.DateTimeFormat('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date())

  return (
    <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/85">
      <div className="hidden border-b bg-primary text-primary-foreground md:block">
        <div className="mx-auto flex h-8 max-w-7xl items-center justify-between px-4 text-xs lg:px-6">
          <p suppressHydrationWarning>{today}</p>
          <p className="tracking-wide">International edition</p>
        </div>
      </div>

      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 lg:px-6">
        <button
          type="button"
          className="inline-flex size-10 items-center justify-center rounded-md hover:bg-accent lg:hidden"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => {
            setMenuOpen((v) => !v)
            setSearchOpen(false)
          }}
        >
          {menuOpen ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
        </button>

        <Logo />

        <nav aria-label="Primary" className="ml-6 hidden flex-1 lg:block">
          <ul className="flex items-center gap-1">
            {mainNav.map((item) => {
              const active = isActive(pathname, item.href)
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'relative rounded-md px-3 py-2 text-sm font-medium transition-colors hover:text-highlight',
                      active ? 'text-foreground' : 'text-muted-foreground',
                    )}
                  >
                    {item.label}
                    {active && (
                      <span aria-hidden className="absolute inset-x-3 -bottom-[13px] h-0.5 bg-highlight" />
                    )}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-1">
          <button
            type="button"
            onClick={() => {
              setSearchOpen((v) => !v)
              setMenuOpen(false)
            }}
            className="inline-flex size-10 items-center justify-center rounded-md hover:bg-accent"
            aria-label={searchOpen ? 'Close search' : 'Open search'}
            aria-expanded={searchOpen}
            aria-controls="site-search"
          >
            {searchOpen ? <X className="size-5" aria-hidden /> : <Search className="size-5" aria-hidden />}
          </button>
          <ThemeToggle />
        </div>
      </div>

      {searchOpen && (
        <div id="site-search" className="border-t bg-background animate-in fade-in slide-in-from-top-2">
          <form
            action="/search"
            role="search"
            onSubmit={() => setSearchOpen(false)}
            className="mx-auto flex max-w-3xl items-center gap-3 px-4 py-5"
          >
            <label htmlFor="header-search" className="sr-only">
              Search FactVerse
            </label>
            <Search className="size-5 shrink-0 text-muted-foreground" aria-hidden />
            <input
              ref={searchInput}
              id="header-search"
              name="q"
              type="search"
              required
              placeholder="Search news, topics and authors"
              className="h-12 w-full bg-transparent font-serif text-xl outline-none placeholder:text-muted-foreground"
            />
            <button
              type="submit"
              className="h-10 shrink-0 rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              Search
            </button>
          </form>
        </div>
      )}

      {menuOpen && (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 bottom-0 top-16 overflow-y-auto border-t bg-background animate-in fade-in lg:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col gap-8 px-4 py-6">
            <ul className="flex flex-col">
              {mainNav.map((item) => (
                <li key={item.href} className="border-b">
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    aria-current={isActive(pathname, item.href) ? 'page' : undefined}
                    className="flex items-center justify-between py-4 font-serif text-2xl font-semibold aria-[current=page]:text-highlight"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="flex flex-col gap-3">
              <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                More sections
              </p>
              <ul className="grid grid-cols-2 gap-2">
                {footerNav.sections.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className="block rounded-md bg-secondary px-3 py-2 text-sm font-medium"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
