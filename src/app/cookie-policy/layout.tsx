import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Cookie Policy & Essential Storage',
  description:
    'Learn how f0undr uses strictly necessary client-side storage for consent preferences with zero third-party advertising trackers.',
  alternates: {
    canonical: 'https://www.f0undrteam.site/cookie-policy',
  },
  openGraph: {
    title: 'Cookie Policy & Essential Storage | f0undr',
    description:
      'Learn how f0undr uses strictly necessary client-side storage for consent preferences with zero third-party advertising trackers.',
    url: 'https://www.f0undrteam.site/cookie-policy',
    type: 'website',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'f0undr Cookie Policy' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cookie Policy & Essential Storage | f0undr',
    description:
      'Learn how f0undr uses strictly necessary client-side storage for consent preferences with zero third-party advertising trackers.',
    images: ['/og-image.png'],
  },
};

export default function CookiePolicyLayout({ children }: { children: React.ReactNode }) {
  return children;
}
