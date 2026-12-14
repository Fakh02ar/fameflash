export const siteConfig = {
  name: 'FactVerse',
  tagline: 'News, explained. Facts, verified.',
  description:
    'FactVerse is an international digital publication covering world news, technology, science, business, health, history and the most remarkable facts about our planet.',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://factverse.news',
  email: 'newsroom@factverse.news',
}

export const mainNav = [
  { label: 'Home', href: '/' },
  { label: 'World', href: '/category/world' },
  { label: 'Technology', href: '/category/technology' },
  { label: 'Science', href: '/category/science' },
  { label: 'Business', href: '/category/business' },
  { label: 'Health', href: '/category/health' },
  { label: 'Entertainment', href: '/category/entertainment' },
  { label: 'Discover', href: '/discover' },
]

export const footerNav = {
  sections: [
    { label: 'World News', href: '/category/world' },
    { label: 'Technology', href: '/category/technology' },
    { label: 'Science & Space', href: '/category/science' },
    { label: 'Business', href: '/category/business' },
    { label: 'Health', href: '/category/health' },
    { label: 'History', href: '/category/history' },
    { label: 'Amazing Facts', href: '/category/facts' },
    { label: 'Entertainment', href: '/category/entertainment' },
  ],
  company: [
    { label: 'About Us', href: '/about' },
    { label: 'Contact Us', href: '/contact' },
    { label: 'Discover', href: '/discover' },
    { label: 'Search', href: '/search' },
  ],
  legal: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms and Conditions', href: '/terms' },
    { label: 'Disclaimer', href: '/disclaimer' },
  ],
}
