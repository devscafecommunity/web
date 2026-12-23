import rss from '@astrojs/rss';
import { postPath, t, type Lang } from '@/i18n';
import { site } from '@/data/site';
import { getPosts } from './posts';

export async function buildFeed(lang: Lang, origin: URL | undefined): Promise<Response> {
  const posts = await getPosts(lang);
  return rss({
    title: `${site.name} — Blog`,
    description: t(lang, 'blog.lead'),
    site: origin ?? site.url,
    customData: `<language>${lang === 'pt' ? 'pt-PT' : 'en'}</language>`,
    items: posts.map((post) => ({
      title: post.entry.data.title,
      description: post.entry.data.description,
      pubDate: post.entry.data.date,
      author: post.entry.data.author,
      categories: post.entry.data.tags,
      link: postPath(post.slug, lang),
    })),
  });
}
