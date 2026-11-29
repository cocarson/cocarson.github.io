import type { APIContext } from 'astro';
import { getPosts, isoDate, type Post } from '../../../lib/posts';
import { renderCard, png } from '../../../lib/og';

export async function getStaticPaths() {
  const posts = await getPosts();
  return posts.map((post) => ({ params: { slug: post.id }, props: { post } }));
}

export async function GET({ props }: APIContext<{ post: Post }>) {
  const { title, summary, date } = props.post.data;
  return png(await renderCard({ title, subtitle: summary, meta: isoDate(date) }));
}
