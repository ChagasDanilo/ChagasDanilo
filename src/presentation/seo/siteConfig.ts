/** Single source of truth for the public identity used by every SEO surface. */
export const siteConfig = {
  url: 'https://danilochagas.com',
  name: 'Danilo Chagas',
  fullName: 'Danilo Chagas Amorim',
  title: 'Danilo Chagas | Engenheiro de Software Sênior, Mobile e IA',
  description:
    'Engenheiro de Software Sênior em Mobile, Full Stack e IA: React Native, Expo, Node.js, NestJS, agentes, RAG e MCP. Conheça os apps publicados e a trajetória.',
  locale: 'pt_BR',
  language: 'pt-BR',
} as const;

export function absoluteUrl(path = '/'): string {
  return new URL(path, siteConfig.url).toString();
}
