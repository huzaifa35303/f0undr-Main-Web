import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const aiAndSearchCrawlers = [
    '*',
    'Googlebot',
    'Bingbot',
    'GPTBot',
    'OAI-SearchBot',
    'ChatGPT-User',
    'ClaudeBot',
    'anthropic-ai',
    'PerplexityBot',
    'Google-Extended',
    'Applebot-Extended',
  ];

  return {
    rules: aiAndSearchCrawlers.map((userAgent) => ({
      userAgent,
      allow: '/',
      disallow: ['/api/'],
    })),
    sitemap: 'https://www.f0undrteam.site/sitemap.xml',
  };
}
