// Share cards (og:image) drawn at build time in the site's own type.
import fs from 'node:fs/promises';
import path from 'node:path';
import satori from 'satori';
import sharp from 'sharp';

const fontDir = path.resolve('src/assets/og-fonts');
const fonts = Promise.all([
  fs.readFile(path.join(fontDir, 'iAWriterMonoS-Bold.ttf')),
  fs.readFile(path.join(fontDir, 'iAWriterMonoS-Regular.ttf')),
  fs.readFile(path.join(fontDir, 'iAWriterQuattroS-Regular.ttf')),
]);

export const OG_WIDTH = 1200;
export const OG_HEIGHT = 630;

type Node = { type: string; props: Record<string, unknown> };
const h = (type: string, style: Record<string, unknown>, children?: unknown): Node => ({
  type,
  props: { style, children },
});

interface Card {
  /** Big line. */
  title: string;
  /** Small line under the rule. */
  subtitle?: string;
  /** Small line at the bottom left, e.g. a date. */
  meta?: string;
  /** Hide the small name at the top (the home card's title is already the name). */
  hideName?: boolean;
}

// Satori has no emoji font; drop emoji rather than draw empty boxes.
const noEmoji = (s: string) => s.replace(/\p{Extended_Pictographic}|\uFE0F|\u200D|\p{Emoji_Modifier}/gu, '').trim();

export async function renderCard({ title: rawTitle, subtitle, meta, hideName }: Card): Promise<Buffer> {
  const [monoBold, mono, quattro] = await fonts;
  const title = noEmoji(rawTitle);
  const size = title.length > 40 ? 56 : title.length > 18 ? 68 : 84;

  const tree = h(
    'div',
    {
      // Satori sizes boxes without the padding, so take it off here.
      width: OG_WIDTH - 2 * 96,
      height: OG_HEIGHT - 2 * 72,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      padding: '72px 96px',
      background: '#ffffff',
      color: '#3a3a3a',
      fontFamily: 'Quattro',
    },
    [
      h('div', { display: 'flex', fontFamily: 'Mono', fontWeight: 700, fontSize: 30, color: '#111111' }, hideName ? '' : 'Carson Covell'),
      h('div', { display: 'flex', flexDirection: 'column', gap: 32 }, [
        h(
          'div',
          { display: 'flex', width: 1008, fontFamily: 'Mono', fontWeight: 700, fontSize: size, lineHeight: 1.15, letterSpacing: '-0.01em', color: '#111111' },
          title,
        ),
        h('div', { display: 'flex', width: 140, height: 3, background: '#c8c8c8' }),
        ...(subtitle ? [h('div', { display: 'flex', width: 940, fontSize: 28, lineHeight: 1.5 }, subtitle)] : []),
      ]),
      h(
        'div',
        { display: 'flex', width: 1008, justifyContent: 'space-between', fontFamily: 'Mono', fontSize: 24, color: '#6b6b6b' },
        [h('div', { display: 'flex' }, meta ?? ''), h('div', { display: 'flex' }, 'carsoncovell.com')],
      ),
    ],
  );

  const svg = await satori(tree as never, {
    width: OG_WIDTH,
    height: OG_HEIGHT,
    fonts: [
      { name: 'Mono', data: monoBold, weight: 700, style: 'normal' },
      { name: 'Mono', data: mono, weight: 400, style: 'normal' },
      { name: 'Quattro', data: quattro, weight: 400, style: 'normal' },
    ],
  });
  return sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();
}

export const png = (buf: Buffer) =>
  new Response(new Uint8Array(buf), { headers: { 'Content-Type': 'image/png' } });
