import type { APIRoute } from 'astro';
import { buildFeed } from '@/utils/feed';

export const GET: APIRoute = (context) => buildFeed('pt', context.site);
