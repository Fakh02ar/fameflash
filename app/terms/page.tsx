import type { Metadata } from 'next'
import { ProsePage } from '@/components/prose-page'

export const metadata: Metadata = {
  title: 'Terms and Conditions',
  description: 'The terms that govern your use of FactVerse.',
  alternates: { canonical: '/terms' },
}

export default function TermsPage() {
  return (
    <ProsePage eyebrow="Legal" title="Terms and Conditions" updated="1 April 2026" intro="By using FactVerse you agree to these terms. Please read them carefully.">
      <h2>Use of the site</h2>
      <p>You may read, share links to and quote short excerpts from FactVerse content for personal, non-commercial purposes, with attribution and a link to the original article.</p>
      <h2>Intellectual property</h2>
      <p>All articles, images, logos and design elements are owned by FactVerse Media or its licensors and are protected by copyright. Republishing full articles requires written permission.</p>
      <h2>User submissions</h2>
      <p>When you send us tips, comments or other material, you confirm you have the right to share it and grant us permission to use it for reporting purposes. We protect confidential sources.</p>
      <h2>Prohibited conduct</h2>
      <ul>
        <li>Scraping or automated bulk downloading of content</li>
        <li>Attempting to disrupt, probe or gain unauthorised access to the site</li>
        <li>Using the site for unlawful purposes</li>
      </ul>
      <h2>Changes</h2>
      <p>We may update these terms from time to time. Continued use of the site after changes take effect means you accept the revised terms.</p>
    </ProsePage>
  )
}
