import type { Metadata } from 'next';
import CookieConsent from '@/components/CookieConsent';
import FirewallGuard from '@/components/FirewallGuard';
import { SEO_KEYWORDS } from '@/data/seoKeywords';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.f0undrteam.site'),
  title: {
    default: 'f0undr | Bespoke Software, AI Agents, 3D WebGL & Games Studio',
    template: '%s | f0undr',
  },
  description:
    'Custom Software, Autonomous AI Agents, Next.js Web Platforms, Desktop & Mobile Apps, 2D/3D Games, and Commercial Creative Media by f0undr Agency. Directed by Muhammad Huzaifa Zahid.',
  keywords: SEO_KEYWORDS,
  authors: [{ name: 'Muhammad Huzaifa Zahid (f0undr)', url: 'https://www.f0undrteam.site' }],
  creator: 'f0undr',
  publisher: 'f0undr Agency',
  applicationName: 'f0undr',
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/icon.png', sizes: '512x512', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://www.f0undrteam.site',
    siteName: 'f0undr',
    title: 'f0undr | Bespoke Software, AI Agents, 3D WebGL & Games Studio',
    description:
      'Commission custom software, cross-platform apps, 3D WebGL, 2D/3D games, commercial creative media, and autonomous AI systems. Directed by Muhammad Huzaifa Zahid.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'f0undr — Bespoke Software, AI Agents, 3D WebGL & Games Studio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'f0undr | Bespoke Software, AI Agents, 3D WebGL & Games Studio',
    description:
      'Commission custom software, cross-platform apps, 3D WebGL, 2D/3D games, and autonomous AI systems.',
    creator: '@f0undr',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      // 1. Google Search Site Name & Identity
      {
        '@type': 'WebSite',
        '@id': 'https://www.f0undrteam.site/#website',
        url: 'https://www.f0undrteam.site',
        name: 'f0undr',
        alternateName: [
          'f0undr Studio',
          'f0undr Team',
          'f0undr Agency',
          'f0undrteam',
        ],
        description:
          'Bespoke software engineering, cross-platform applications, 2D/3D game development, autonomous AI systems, and commercial creative media.',
        publisher: {
          '@id': 'https://www.f0undrteam.site/#organization',
        },
      },

      // 2. Organization Schema for Favicon & Knowledge Graph
      {
        '@type': 'Organization',
        '@id': 'https://www.f0undrteam.site/#organization',
        name: 'f0undr',
        legalName: 'f0undr Agency',
        url: 'https://www.f0undrteam.site',
        logo: {
          '@type': 'ImageObject',
          url: 'https://www.f0undrteam.site/icon.png',
          width: 512,
          height: 512,
        },
        image: 'https://www.f0undrteam.site/og-image.png',
        email: 'huzaifa.f0undr@gmail.com',
        telephone: '+923446789261',
        founder: {
          '@type': 'Person',
          name: 'Muhammad Huzaifa Zahid',
          alternateName: ['M. Huzaifa', 'f0undr'],
          jobTitle: 'Founder & Lead Architect',
        },
        employee: [
          {
            '@type': 'Person',
            name: 'Muhammad Huzaifa Zahid',
            alternateName: 'f0undr',
            jobTitle: 'Founder & Lead Architect',
          },
          {
            '@type': 'Person',
            name: 'Rai Abdul Rehman',
            jobTitle: 'Chief Financial Officer (CFO)',
          },
          {
            '@type': 'Person',
            name: 'Rao Muhammad Ammar Asim',
            jobTitle: 'Chief Operating Officer (COO)',
          },
          {
            '@type': 'Person',
            name: 'Ayyan Malik',
            jobTitle: 'Chief Technology & Information Officer (CTO / CIO)',
          },
          {
            '@type': 'Person',
            name: 'Rana Ayyan Azeem',
            jobTitle: 'Senior Staff',
          },
          {
            '@type': 'Person',
            name: 'Muhammad Hassaan Kaleem',
            jobTitle: 'Team Lead / Supervisor',
          },
        ],
        knowsAbout: [
          'Bespoke Software Engineering',
          'Autonomous AI Agents & Model Context Protocol (MCP)',
          'Three.js r170 & WebGL2 Interactive 3D Websites',
          'Cross-Platform Desktop & Mobile Applications',
          'Godot 4 & WebAssembly Game Development',
          'REA Binary Inspection & Security Hardening',
          '4K Commercial Video & Key Visual Production',
        ],
        contactPoint: {
          '@type': 'ContactPoint',
          telephone: '+923446789261',
          contactType: 'customer service',
          availableLanguage: ['English', 'Urdu'],
          url: 'https://www.f0undrteam.site/contact',
        },
        sameAs: [
          'https://order.f0undrteam.site',
          'https://ai.f0undrteam.site',
          'https://store.f0undrteam.site',
          'https://shareideas.f0undrteam.site',
          'https://www.instagram.com/huzaifa.f0undr/?hl=en',
          'https://www.facebook.com/profile.php?id=61596779771244',
          'https://github.com/huzaifa35303',
          'https://github.com/huzaifa35303/f0undr-Main-Web',
        ],
      },

      // 3. SiteNavigationElement (Produces the rich Google Sitelinks like "Download Apps", "TV Shows")
      {
        '@type': 'ItemList',
        itemListElement: [
          {
            '@type': 'SiteNavigationElement',
            position: 1,
            name: 'f0undr Order Portal',
            description:
              'Commission bespoke software, cross-platform apps, 2D/3D games, cinematic videos, and autonomous AI systems.',
            url: 'https://order.f0undrteam.site/',
          },
          {
            '@type': 'SiteNavigationElement',
            position: 2,
            name: 'Capabilities & Services',
            description:
              'Custom software, cross-platform mobile/desktop apps, 2D/3D game engines, and commercial advertising.',
            url: 'https://www.f0undrteam.site/capabilities',
          },
          {
            '@type': 'SiteNavigationElement',
            position: 3,
            name: 'Selected Works & Case Studies',
            description:
              'Commercial video advertisements, FMCG product packaging campaigns, and deep-tech security architectures.',
            url: 'https://www.f0undrteam.site/work',
          },
          {
            '@type': 'SiteNavigationElement',
            position: 4,
            name: 'Direct Contact Hub',
            description:
              'Direct project dispatch via WhatsApp (+92 344 6789261), Discord (king_huzaifa001), and phone call.',
            url: 'https://www.f0undrteam.site/contact',
          },
          {
            '@type': 'SiteNavigationElement',
            position: 5,
            name: 'f0undr AI Platform',
            description:
              'Direct access to our live autonomous intelligence workflows and agent orchestration platform.',
            url: 'https://ai.f0undrteam.site/',
          },
          {
            '@type': 'SiteNavigationElement',
            position: 6,
            name: 'f0undr Store',
            description:
              'Digital products, developer kits, and studio releases from f0undr.',
            url: 'https://store.f0undrteam.site/',
          },
          {
            '@type': 'SiteNavigationElement',
            position: 7,
            name: 'Architecture & Open Ecosystems',
            description:
              'The nine open-source repositories and engineering systems powering f0undr.',
            url: 'https://www.f0undrteam.site/architecture',
          },
          {
            '@type': 'SiteNavigationElement',
            position: 8,
            name: 'Leadership & Core Team',
            description:
              'Meet Founder Muhammad Huzaifa Zahid and the f0undr executive and engineering team.',
            url: 'https://www.f0undrteam.site/team',
          },
        ],
      },

      // 4. ProfessionalService Schema
      {
        '@type': 'ProfessionalService',
        '@id': 'https://www.f0undrteam.site/#service',
        name: 'f0undr Agency',
        url: 'https://www.f0undrteam.site',
        image: 'https://www.f0undrteam.site/og-image.png',
        telephone: '+923446789261',
        priceRange: '$$$$',
        address: {
          '@type': 'PostalAddress',
          addressCountry: 'Worldwide',
        },
        founder: {
          '@type': 'Person',
          name: 'M. Huzaifa',
        },
      },
    ],
  };

  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <meta name="application-name" content="f0undr" />
        <meta name="apple-mobile-web-app-title" content="f0undr" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <link rel="alternate" type="text/plain" title="LLMs.txt AI Manifest" href="/llms.txt" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="min-h-screen bg-bg text-text-primary antialiased selection:bg-accent-subtle selection:text-accent">
        <FirewallGuard siteId="founderteam-main" />
        {children}
        <CookieConsent />
      </body>
    </html>
  );
}
