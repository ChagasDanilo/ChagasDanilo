import type { MetadataRoute } from 'next';
import { siteConfig } from '@/src/presentation/seo/siteConfig';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.title,
    short_name: siteConfig.name,
    description: siteConfig.description,
    lang: siteConfig.language,
    start_url: '/',
    display: 'browser',
    background_color: '#ffffff',
    theme_color: '#253e6e',
    icons: [{ src: '/favicon.png', sizes: '512x512', type: 'image/png' }],
  };
}
