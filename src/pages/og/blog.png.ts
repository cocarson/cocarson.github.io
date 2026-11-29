import { renderCard, png } from '../../lib/og';

export async function GET() {
  return png(await renderCard({ title: 'Blog', subtitle: 'Writing and photos.' }));
}
