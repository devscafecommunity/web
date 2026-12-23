import { getCollection, type CollectionEntry } from 'astro:content';
import { otherLang, parsePostId, type Lang } from '@/i18n';

export interface Post {
  readonly entry: CollectionEntry<'blog'>;
  readonly lang: Lang;
  readonly slug: string;
}

async function loadPosts(): Promise<Post[]> {
  const entries = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);
  return entries.map((entry) => ({ entry, ...parsePostId(entry.id) }));
}

/** Publicações de uma língua, da mais recente para a mais antiga. */
export async function getPosts(lang: Lang): Promise<Post[]> {
  const posts = await loadPosts();
  return posts
    .filter((post) => post.lang === lang)
    .sort((a, b) => b.entry.data.date.getTime() - a.entry.data.date.getTime());
}

/** Indica se a publicação existe na outra língua (mesmo slug). */
export async function hasTranslation(post: Post): Promise<boolean> {
  const posts = await loadPosts();
  const target = otherLang(post.lang);
  return posts.some((other) => other.lang === target && other.slug === post.slug);
}
