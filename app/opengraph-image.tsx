import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { siteConfig } from '@/src/presentation/seo/siteConfig';

export const alt = `${siteConfig.name}, Engenheiro de Software Sênior: Mobile, Full Stack e IA`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const FONT_DIR = 'assets/fonts';
const TOPICS = ['React Native', 'Expo', 'Node.js', 'Next.js', 'IA'];

export default async function OpenGraphImage() {
  const [medium, extraBold, portrait] = await Promise.all([
    readFile(join(process.cwd(), FONT_DIR, 'montserrat-latin-500-normal.woff')),
    readFile(join(process.cwd(), FONT_DIR, 'montserrat-latin-800-normal.woff')),
    readFile(join(process.cwd(), 'public/danilo-chagas.png'), 'base64'),
  ]);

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
          backgroundColor: '#253e6e',
          color: '#ffffff',
          fontFamily: 'Montserrat',
          fontWeight: 500,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 28, fontSize: 30 }}>
          <img
            src={`data:image/png;base64,${portrait}`}
            alt=""
            width={120}
            height={120}
            style={{ borderRadius: 20 }}
          />
          <span style={{ color: '#d5ddf0' }}>{new URL(siteConfig.url).host}</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div
            style={{
              display: 'flex',
              fontSize: 112,
              fontWeight: 800,
              letterSpacing: '-0.035em',
              lineHeight: 1.05,
            }}
          >
            {siteConfig.name}
          </div>
          <span style={{ marginTop: 24, fontSize: 40, color: '#8ee5d4' }}>Engenheiro de Software Sênior</span>
          <span style={{ marginTop: 8, fontSize: 32, color: '#d5ddf0' }}>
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
                backgroundColor: '#1c2f54',
                color: '#ffffff',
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
