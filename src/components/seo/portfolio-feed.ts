import { getCV, type Locale } from '../../i18n';
import { credentialHref } from '../../i18n/credentials';
import { experienceHref } from '../../i18n/experience';
import { portfolioSections, sectionId } from '../../i18n/sections';
import { discoveryResponse, pagePath, projectPath, rssPath, rssTitle, sectionPath, siteUrl } from './discovery';

// Keep the original GUID namespace so feed readers recognize published items.
const guidOrigin = 'https://dendikcreation.dev';

function escapeXml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

export function portfolioFeed(locale: Locale): Response {
  const { projects, work, certificates } = getCV(locale);
  const absolute = (path: string) => escapeXml(siteUrl(path));
  const description = locale === 'id'
    ? 'Proyek, pengalaman kerja, dan sertifikasi dari portofolio Dendi’ Setiawan.'
    : 'Projects, work experience, and certifications from Dendi’ Setiawan’s portfolio.';
  const relatedLinks = portfolioSections(locale)
    .filter(({ id }) => id === sectionId.projects || id === sectionId.experience || id === sectionId.credentials)
    .map(({ id, title }) => `    <atom:link href="${absolute(sectionPath(locale, id))}" rel="related" title="${escapeXml(title)}" />`);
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
    ...certificates.filter(({ type }) => type === 'certification').map((certificate) => ({
      title: certificate.name,
      path: credentialHref(locale, certificate.slug),
      description: certificate.detailSummary ?? certificate.summary,
      date: certificate.date,
      category: locale === 'id' ? 'Sertifikasi' : 'Certifications',
    })),
  ];
  const items = entries
    .sort((a, b) => b.date.localeCompare(a.date))
    .map((entry) => {
      const url = absolute(entry.path);
      const guid = escapeXml(new URL(entry.path, guidOrigin).href);
      // CV dates describe the entries, not when the feed published them.
      return `    <item>
      <title>${escapeXml(entry.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${guid}</guid>
      <description>${escapeXml(entry.description)}</description>
      <category>${escapeXml(entry.category)}</category>
      ${entry.date ? `<dc:date>${escapeXml(entry.date)}</dc:date>` : ''}
    </item>`;
    });

  return discoveryResponse(`<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>${escapeXml(rssTitle(locale))}</title>
    <link>${absolute(pagePath(locale, '/'))}</link>
    <atom:link href="${absolute(rssPath(locale))}" rel="self" type="application/rss+xml" />
${relatedLinks.join('\n')}
    <description>${escapeXml(description)}</description>
    <language>${locale}</language>
    <ttl>60</ttl>
${items.join('\n')}
  </channel>
</rss>
`, 'application/rss+xml');
}
