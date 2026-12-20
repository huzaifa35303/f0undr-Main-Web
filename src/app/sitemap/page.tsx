import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { PROJECTS } from '@/data/projects';
import { ArrowLeft, ArrowUpRight, Map } from 'lucide-react';

export const metadata: Metadata = {
  title: 'HTML Sitemap & Directory',
  description:
    'Complete HTML sitemap of f0undr pages, live platform subdomains, Selected Works case studies, capabilities, team, and legal compliance pages.',
  alternates: {
    canonical: 'https://www.f0undrteam.site/sitemap',
  },
  openGraph: {
    title: 'HTML Sitemap & Directory | f0undr',
    description: 'Browse every public page, platform subdomain, and case study across f0undr.',
    url: 'https://www.f0undrteam.site/sitemap',
    type: 'website',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'f0undr Sitemap' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'HTML Sitemap & Directory | f0undr',
    description: 'Browse every public page, platform subdomain, and case study across f0undr.',
    images: ['/og-image.png'],
  },
};

export default function HtmlSitemapPage() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip bg-bg text-text-primary">
      <Navbar />
      <main className="flex-1 pt-28 pb-24 px-6">
        <div className="max-w-4xl mx-auto">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-mono text-text-secondary hover:text-accent transition-standard mb-8"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>return to home</span>
          </Link>

          <div className="border-b border-border-subtle pb-8 mb-10">
            <span className="inline-flex items-center gap-2 text-xs font-mono text-accent lowercase mb-3">
              <Map className="w-3.5 h-3.5" />
              <span>site directory</span>
            </span>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-text-primary">
              HTML Sitemap
            </h1>
            <p className="text-text-secondary text-sm mt-3">
              Every public page, live platform subdomain, and case study across the f0undr network.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <section className="glass-panel p-6 rounded-2xl border-border-subtle">
              <h2 className="text-sm font-mono text-accent uppercase tracking-wider mb-4">
                Core Pages
              </h2>
              <ul className="space-y-2.5 text-sm">
                <li><Link href="/" className="hover:text-accent transition-standard">Home</Link></li>
                <li><Link href="/capabilities" className="hover:text-accent transition-standard">Capabilities &amp; Services</Link></li>
                <li><Link href="/work" className="hover:text-accent transition-standard">Selected Works &amp; Portfolio</Link></li>
                <li><Link href="/architecture" className="hover:text-accent transition-standard">Architecture &amp; Open Ecosystems</Link></li>
                <li><Link href="/team" className="hover:text-accent transition-standard">Leadership &amp; Core Team</Link></li>
                <li><Link href="/contact" className="hover:text-accent transition-standard">Direct Contact Hub</Link></li>
                <li><Link href="/order" className="hover:text-accent transition-standard">Order &amp; Scope Estimator</Link></li>
              </ul>
            </section>

            <section className="glass-panel p-6 rounded-2xl border-border-subtle">
              <h2 className="text-sm font-mono text-accent uppercase tracking-wider mb-4">
                Live f0undr Platforms
              </h2>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <a href="https://order.f0undrteam.site/" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-standard inline-flex items-center gap-1">
                    <span>Order Portal</span><ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </li>
                <li>
                  <a href="https://ai.f0undrteam.site/" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-standard inline-flex items-center gap-1">
                    <span>f0undr AI Platform</span><ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </li>
                <li>
                  <a href="https://store.f0undrteam.site/" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-standard inline-flex items-center gap-1">
                    <span>f0undr Store</span><ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </li>
                <li>
                  <a href="https://shareideas.f0undrteam.site/" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-standard inline-flex items-center gap-1">
                    <span>ShareIdeas</span><ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </li>
              </ul>
            </section>

            <section className="glass-panel p-6 rounded-2xl border-border-subtle">
              <h2 className="text-sm font-mono text-accent uppercase tracking-wider mb-4">
                Case Studies &amp; Previews
              </h2>
              <ul className="space-y-2.5 text-sm">
                {PROJECTS.map((p) => (
                  <li key={p.id}>
                    <Link href={`/work/${p.id}`} className="hover:text-accent transition-standard">
                      {p.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>

            <section className="glass-panel p-6 rounded-2xl border-border-subtle">
              <h2 className="text-sm font-mono text-accent uppercase tracking-wider mb-4">
                Legal &amp; Machine-Readable
              </h2>
              <ul className="space-y-2.5 text-sm">
                <li><Link href="/privacy" className="hover:text-accent transition-standard">Privacy Policy</Link></li>
                <li><Link href="/terms" className="hover:text-accent transition-standard">Terms of Service</Link></li>
                <li><Link href="/refund" className="hover:text-accent transition-standard">Refund Policy</Link></li>
                <li><Link href="/cookie-policy" className="hover:text-accent transition-standard">Cookie Policy</Link></li>
                <li><a href="/sitemap.xml" className="hover:text-accent transition-standard font-mono text-xs">XML Sitemap (/sitemap.xml)</a></li>
                <li><a href="/llms.txt" className="hover:text-accent transition-standard font-mono text-xs">AI Manifest (/llms.txt)</a></li>
              </ul>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
