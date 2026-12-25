import { getCV } from '../../i18n';
import { DEFAULT_LOCALE, type Locale } from '../../i18n/locales';

export function pagePath(locale: Locale, pathname: string): string {
  const barePath = pathname.replace(/^\/id(?=\/|$)/, '').replace(/\/+$/, '');
  return `${locale === DEFAULT_LOCALE ? '' : `/${locale}`}${barePath}/`;
}

export function projectPath(locale: Locale, slug: string): string {
  return pagePath(locale, `/projects/${slug}`);
}

export function rssPath(locale: Locale): string {
  return `${pagePath(locale, '/')}rss.xml`;
}

export function rssTitle(locale: Locale): string {
  return `${locale === 'id' ? 'Proyek & Pengalaman' : 'Projects & Experience'} | ${getCV(locale).basics.name}`;
}

export function discoveryResponse(body: string, contentType: string): Response {
  return new Response(body, {
    headers: {
      'Content-Type': `${contentType}; charset=utf-8`,
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
