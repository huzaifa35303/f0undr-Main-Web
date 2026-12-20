import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import ArchitectureGraph from '@/components/ArchitectureGraph';
import Footer from '@/components/Footer';
import { ArrowLeft, ArrowUpRight, GitBranch } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Architecture & Open Ecosystems',
  description:
    'Explore f0undr open-source building blocks: agency-agents, codebase-memory-mcp, graphify, open-seo, hallmark, public-apis, rea, appflowy, and voicestudio.',
  alternates: {
    canonical: 'https://www.f0undrteam.site/architecture',
  },
  openGraph: {
    title: 'Architecture & Open Ecosystems | f0undr',
    description:
      'Explore the nine open-source systems and engineering toolkits powering f0undr software, AI agents, and verification pipelines.',
    url: 'https://www.f0undrteam.site/architecture',
    type: 'website',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'f0undr Architecture & Open Ecosystems' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Architecture & Open Ecosystems | f0undr',
    description:
      'Explore the nine open-source systems and engineering toolkits powering f0undr software, AI agents, and verification pipelines.',
    images: ['/og-image.png'],
  },
};

const OPEN_REPOS = [
  {
    name: 'agency-agents',
    role: 'Agent Workforce Framework',
    description: 'Multi-agent role definitions and orchestration workflows powering f0undr autonomous agent fleets.',
    href: 'https://github.com/huzaifa35303',
  },
  {
    name: 'codebase-memory-mcp',
    role: 'AST Knowledge Graph MCP',
    description: 'Indexes repository structure, call graphs, and symbols into an MCP-queryable memory graph.',
    href: 'https://github.com/huzaifa35303',
  },
  {
    name: 'graphify',
    role: 'Knowledge Synthesis Engine',
    description: 'Transforms code, docs, and media into clustered knowledge graphs and architectural audits.',
    href: 'https://github.com/huzaifa35303',
  },
  {
    name: 'open-seo',
    role: 'Technical SEO & GEO Suite',
    description: 'Automated technical SEO auditing, metadata validation, sitemap hygiene, and search-readiness checks.',
    href: 'https://github.com/huzaifa35303',
  },
  {
    name: 'hallmark',
    role: 'Design & UI Finish Gate',
    description: 'Enforces token-based design discipline, visual hierarchy, and layout quality across web builds.',
    href: 'https://github.com/huzaifa35303',
  },
  {
    name: 'public-apis',
    role: 'API Integration Catalog',
    description: 'Curated directory of public REST and GraphQL APIs used as external data sources and integrations.',
    href: 'https://github.com/huzaifa35303',
  },
  {
    name: 'rea',
    role: 'Reverse Engineering & Security',
    description: 'Binary inspection, native boundary analysis, and release exposure auditing for shipped software.',
    href: 'https://github.com/huzaifa35303',
  },
  {
    name: 'appflowy',
    role: 'Workspace & Docs Knowledge Base',
    description: 'Structured project notes, engineering specs, and team documentation organization.',
    href: 'https://github.com/huzaifa35303',
  },
  {
    name: 'voicestudio',
    role: 'Local Voice & Audio Synthesis',
    description: 'Speech generation, audio transcription, and narration automation for media and agent workflows.',
    href: 'https://github.com/huzaifa35303',
  },
];

export default function ArchitecturePage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': 'https://www.f0undrteam.site/architecture#webpage',
        url: 'https://www.f0undrteam.site/architecture',
        name: 'Architecture & Open Ecosystems | f0undr',
        description:
          'Explore f0undr open-source building blocks: agency-agents, codebase-memory-mcp, graphify, open-seo, hallmark, public-apis, rea, appflowy, and voicestudio.',
        isPartOf: { '@id': 'https://www.f0undrteam.site/#website' },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.f0undrteam.site/' },
          { '@type': 'ListItem', position: 2, name: 'Architecture', item: 'https://www.f0undrteam.site/architecture' },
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
            <span className="text-xs font-mono text-accent lowercase">open ecosystems // building blocks</span>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-text-primary mt-2">
              Architecture &amp; Open Ecosystems
            </h1>
            <p className="text-text-secondary text-sm mt-3 max-w-2xl">
              The nine open-source repositories and engineering systems that power f0undr builds, audits, and autonomous workflows.
            </p>
          </div>
        </div>

        <section className="py-12 px-6">
          <div className="max-w-container mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {OPEN_REPOS.map((repo) => (
              <a
                key={repo.name}
                href={repo.href}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-panel rounded-2xl p-6 flex flex-col justify-between border-border-subtle hover:border-accent/40 transition-standard group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono text-accent">
                      <GitBranch className="w-3.5 h-3.5" />
                      <span>{repo.role}</span>
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-text-muted group-hover:text-accent transition-standard" />
                  </div>
                  <h2 className="text-xl font-bold text-text-primary group-hover:text-accent transition-standard font-mono mb-2">
                    {repo.name}
                  </h2>
                  <p className="text-xs text-text-secondary leading-relaxed">
                    {repo.description}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </section>

        <ArchitectureGraph />
      </main>
      <Footer />
    </div>
  );
}
