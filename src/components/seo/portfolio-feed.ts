import { getCV, type Locale } from '../../i18n';
import { experienceHref } from '../../i18n/experience';
import { discoveryResponse, pagePath, projectPath, rssPath, rssTitle } from './discovery';

function escapeXml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

export function portfolioFeed(locale: Locale, site?: URL): Response {
  const { basics, projects, work } = getCV(locale);
  const canonical = (path: string) => escapeXml(new URL(path, site ?? basics.url).href);
  const description = locale === 'id'
    ? 'Proyek dan pengalaman kerja dari portofolio Dendi’ Setiawan.'
    : 'Projects and work experience from Dendi’ Setiawan’s portfolio.';
  const entries = [
    ...projects.map((project) => ({
      title: project.name,
      path: projectPath(locale, project.slug),
      description: project.seoDescription,
      date: project.date,
      category: locale === 'id' ? 'Proyek' : 'Projects',
    })),
    ...work.map((role) => ({
      title: `${role.position} · ${role.name}`,
      path: experienceHref(locale, role.slug),
      description: role.summary,
      date: role.startDate,
      category: locale === 'id' ? 'Pengalaman' : 'Experience',
    })),
  ];
  const items = entries
    .sort((a, b) => b.date.localeCompare(a.date))
    .map((entry) => {
      const url = canonical(entry.path);
      // The CV gives a timeline month, not a publication timestamp.
      return `    <item>
      <title>${escapeXml(entry.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <description>${escapeXml(entry.description)}</description>
      <category>${escapeXml(entry.category)}</category>
      ${entry.date ? `<dc:date>${escapeXml(entry.date)}</dc:date>` : ''}
    </item>`;
    });

  return discoveryResponse(`<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>${escapeXml(rssTitle(locale))}</title>
    <link>${canonical(pagePath(locale, '/'))}</link>
    <atom:link href="${canonical(rssPath(locale))}" rel="self" type="application/rss+xml" />
    <description>${escapeXml(description)}</description>
    <language>${locale}</language>
    <ttl>60</ttl>
${items.join('\n')}
  </channel>
</rss>
`, 'application/rss+xml');
}
