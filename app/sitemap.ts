import type { MetadataRoute } from 'next';
import { absoluteUrl } from '@/src/presentation/seo/siteConfig';

/** Content ships with the code, so the build date is the last modification date. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: absoluteUrl(), lastModified: new Date() }];
}
