import type { Metadata } from 'next'
import { ProsePage } from '@/components/prose-page'
import { siteConfig } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How FactVerse collects, uses and protects your personal information.',
  alternates: { canonical: '/privacy' },
}

export default function PrivacyPage() {
  return (
    <ProsePage eyebrow="Legal" title="Privacy Policy" updated="1 April 2026" intro="Your privacy matters to us. This policy explains what information we collect, why we collect it and the choices you have.">
      <h2>Information we collect</h2>
      <ul>
        <li><strong>Information you give us</strong>, such as your email address when you subscribe to a newsletter, or your name and message when you contact us.</li>
        <li><strong>Usage information</strong>, such as pages viewed and approximate location, collected through privacy-respecting analytics.</li>
        <li><strong>Cookies</strong> used to remember preferences like dark mode and to measure site performance.</li>
      </ul>
      <h2>How we use it</h2>
      <p>We use your information to send the newsletters you request, respond to your messages, understand which stories are useful to readers and keep the site secure. We do not sell your personal information.</p>
      <h2>Sharing</h2>
      <p>We share data only with service providers who help us operate the site (for example hosting, email delivery and analytics), under contracts that require them to protect it, or when required by law.</p>
      <h2>Your rights</h2>
      <p>Depending on where you live, you may have the right to access, correct, delete or export your data, and to object to certain processing. Every newsletter includes a one-click unsubscribe link.</p>
      <h2>Contact</h2>
      <p>For privacy requests, email <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.</p>
    </ProsePage>
  )
}
