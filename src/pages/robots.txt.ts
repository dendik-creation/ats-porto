import type { APIRoute } from 'astro';
import { discoveryResponse, siteUrl } from '../components/seo/discovery';

export const GET: APIRoute = () => discoveryResponse(
  `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl('/sitemap.xml')}\n`,
  'text/plain',
);
