import { renderCard, png } from '../../lib/og';

export async function GET() {
  return png(
    await renderCard({
      title: 'Carson Covell',
      hideName: true,
      subtitle: 'Senior Staff Software Engineer at Mailchimp. Photography and mountain biking in Dillon, Colorado.',
    }),
  );
}
