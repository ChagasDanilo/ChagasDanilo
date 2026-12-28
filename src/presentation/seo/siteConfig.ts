/** Single source of truth for the public identity used by every SEO surface. */
export const siteConfig = {
  url: 'https://danilochagas.com',
  name: 'Danilo Chagas',
  fullName: 'Danilo Chagas Amorim',
  title: 'Danilo Chagas | Engenheiro de Software Sênior, Mobile e IA',
  description:
    'Danilo Chagas, Engenheiro de Software Sênior (Senior Software Engineer) em React Native, Expo, Node.js, Next.js e IA. Conheça meus serviços, apps e projetos.',
  locale: 'pt_BR',
  language: 'pt-BR',
} as const;

export function absoluteUrl(path = '/'): string {
  return new URL(path, siteConfig.url).toString();
}
