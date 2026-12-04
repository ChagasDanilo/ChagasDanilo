import type { Metadata, Viewport } from 'next';
import { Analytics } from '@vercel/analytics/next';
import '@fontsource-variable/montserrat';
import '@fontsource-variable/jetbrains-mono';
import { MotionProvider } from '@/src/presentation/components/ui/MotionProvider';
import './globals.css';

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0a122a' },
  ],
  colorScheme: 'light dark',
  viewportFit: 'cover',
};

export const metadata: Metadata = {
  title: 'Danilo Chagas | Senior Software Engineer',
  description:
    'Portfólio de Danilo Chagas, Senior Software Engineer especialista em Mobile, Full Stack e Engenharia de IA (React Native, Expo, TypeScript, Node.js, NestJS, Agentes, RAG, MCP, Harness e Skills).',
  openGraph: {
    title: 'Danilo Chagas | Senior Software Engineer',
    description:
      'Senior Software Engineer | Mobile, Full Stack & AI Engineering | React Native, Expo, TypeScript, Node.js, Agentes de IA, RAG, MCP & Agent Harness.',
    type: 'website',
    locale: 'pt_BR',
  },
  other: {
    'text-scale': 'scale',
  },
};

const THEME_INIT_SCRIPT = `(function(){try{var s=localStorage.getItem("color-scheme");if(s==="light"||s==="dark"){var m=document.querySelector('meta[name="color-scheme"]');if(m){m.content=s;}else{m=document.createElement("meta");m.name="color-scheme";m.content=s;document.head.appendChild(m);}}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="h-full antialiased" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-full flex flex-col bg-bg-base text-fg-base">
        <MotionProvider>{children}</MotionProvider>
        <Analytics />
      </body>
    </html>
  );
}
