import type { APIRoute } from 'astro';
import { portfolioFeed } from '../../components/seo/portfolio-feed';

export const GET: APIRoute = ({ site }) => portfolioFeed('id', site);
