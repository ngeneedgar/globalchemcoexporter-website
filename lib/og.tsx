import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { site } from './site';

export const ogSize = { width: 1200, height: 630 };

/** Shared 1200×630 share card: photo background, dark shade, title and site name. */
export async function ogImage({ eyebrow, title, badge, photo }: { eyebrow: string; title: string; badge?: string; photo: string }) {
  const data = await readFile(join(process.cwd(), 'public', photo));
  const src = `data:image/jpeg;base64,${data.toString('base64')}`;
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', position: 'relative', background: '#0A1C24' }}>
        <img src={src} width={1200} height={630} style={{ position: 'absolute', top: 0, left: 0, width: 1200, height: 630, objectFit: 'cover' }} />
        <div style={{ position: 'absolute', top: 0, left: 0, width: 1200, height: 630, display: 'flex', backgroundImage: 'linear-gradient(90deg, rgba(10,28,36,0.94) 0%, rgba(10,28,36,0.78) 55%, rgba(10,28,36,0.35) 100%)' }} />
        <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '64px 72px', width: '100%', color: '#fff' }}>
          <div style={{ display: 'flex', fontSize: 28, letterSpacing: 4, textTransform: 'uppercase', color: '#9FD8C8' }}>{eyebrow}</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            <div style={{ display: 'flex', fontSize: 76, fontWeight: 700, lineHeight: 1.05, maxWidth: 900 }}>{title}</div>
            {badge ? (
              <div style={{ display: 'flex' }}>
                <div style={{ display: 'flex', fontSize: 34, padding: '10px 22px', border: '2px solid #9FD8C8', borderRadius: 8, color: '#9FD8C8' }}>{badge}</div>
              </div>
            ) : null}
          </div>
          <div style={{ display: 'flex', fontSize: 30, color: 'rgba(255,255,255,0.85)' }}>{site.name} · Basel, Switzerland</div>
        </div>
      </div>
    ),
    ogSize,
  );
}
