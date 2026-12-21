import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import TeamSection from '@/components/TeamSection';
import Footer from '@/components/Footer';
import { ArrowLeft } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Leadership & Core Team',
  description:
    'Meet the f0undr leadership team led by Founder Muhammad Huzaifa Zahid alongside CFO Rai Abdul Rehman, COO Rao Muhammad Ammar Asim, and CTO Ayyan Malik.',
  alternates: {
    canonical: 'https://www.f0undrteam.site/team',
  },
  openGraph: {
    title: 'Leadership & Core Team | f0undr',
    description:
      'Meet the f0undr leadership, executive, and engineering team directing software, AI, and commercial media builds.',
    url: 'https://www.f0undrteam.site/team',
    type: 'website',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'f0undr Leadership & Core Team' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Leadership & Core Team | f0undr',
    description:
      'Meet the f0undr leadership, executive, and engineering team directing software, AI, and commercial media builds.',
    images: ['/og-image.png'],
  },
};

export default function TeamPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': 'https://www.f0undrteam.site/team#webpage',
        url: 'https://www.f0undrteam.site/team',
        name: 'Leadership & Core Team | f0undr',
        description:
          'Meet the f0undr leadership team led by Founder Muhammad Huzaifa Zahid.',
        isPartOf: { '@id': 'https://www.f0undrteam.site/#website' },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.f0undrteam.site/' },
          { '@type': 'ListItem', position: 2, name: 'Team', item: 'https://www.f0undrteam.site/team' },
        ],
      },
    ],
  };

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip bg-bg text-text-primary">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navbar />
      <main className="flex-1 pt-28">
        <div className="max-w-container mx-auto px-6 mb-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-mono text-text-secondary hover:text-accent transition-standard mb-6"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>return to home</span>
          </Link>
          <div className="border-b border-border-subtle pb-6">
            <span className="text-xs font-mono text-accent lowercase">principal &amp; executives</span>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-text-primary mt-2">
              f0undr Leadership &amp; Core Team
            </h1>
          </div>
        </div>
        <TeamSection />
      </main>
      <Footer />
    </div>
  );
}
