import type { MetadataRoute } from 'next';
import { absoluteUrl } from '@/src/presentation/seo/siteConfig';

/** Everything is public: the wildcard also welcomes AI crawlers (GPTBot, ClaudeBot, PerplexityBot...). */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: absoluteUrl('/sitemap.xml'),
  };
}
