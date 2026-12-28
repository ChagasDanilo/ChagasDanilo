import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { siteConfig } from '@/src/presentation/seo/siteConfig';

export const alt = `${siteConfig.name}, Engenheiro de Software Sênior: Mobile, Full Stack e IA`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const FONT_DIR = 'node_modules/@fontsource/montserrat/files';
const TOPICS = ['React Native', 'Node.js', 'Agentes de IA', 'RAG', 'MCP'];

export default async function OpenGraphImage() {
  const [medium, extraBold, brandMark] = await Promise.all([
    readFile(join(process.cwd(), FONT_DIR, 'montserrat-latin-500-normal.woff')),
    readFile(join(process.cwd(), FONT_DIR, 'montserrat-latin-800-normal.woff')),
    readFile(join(process.cwd(), 'public/favicon.png'), 'base64'),
  ]);
  const [firstName, ...lastNames] = siteConfig.name.split(' ');

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 72,
          backgroundColor: '#0a122a',
          color: '#ffffff',
          fontFamily: 'Montserrat',
          fontWeight: 500,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 20, fontSize: 28 }}>
          <img src={`data:image/png;base64,${brandMark}`} alt="" width={64} height={64} />
          <span style={{ color: '#adbce1' }}>{new URL(siteConfig.url).host}</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div
            style={{
              display: 'flex',
              gap: 28,
              fontSize: 112,
              fontWeight: 800,
              letterSpacing: '-0.035em',
              lineHeight: 1.05,
            }}
          >
            <span>{firstName}</span>
            <span style={{ color: '#4dcfbb' }}>{lastNames.join(' ')}</span>
          </div>
          <span style={{ marginTop: 24, fontSize: 40 }}>Engenheiro de Software Sênior</span>
          <span style={{ marginTop: 8, fontSize: 32, color: '#adbce1' }}>
            Mobile, Full Stack e Engenharia de IA
          </span>
        </div>

        <div style={{ display: 'flex', gap: 16 }}>
          {TOPICS.map((topic) => (
            <span
              key={topic}
              style={{
                padding: '12px 24px',
                borderRadius: 14,
                border: '1px solid #253e6e',
                backgroundColor: '#132040',
                color: '#8ee5d4',
                fontSize: 24,
              }}
            >
              {topic}
            </span>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: 'Montserrat', data: medium, weight: 500, style: 'normal' },
        { name: 'Montserrat', data: extraBold, weight: 800, style: 'normal' },
      ],
    },
  );
}
