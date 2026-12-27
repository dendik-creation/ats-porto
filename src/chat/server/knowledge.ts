import type { CV } from '../../data/cv.ts';
import { getCV, LOCALES, type Locale } from '../../i18n/index.ts';
import { credentialHref, credentialsHref } from '../../i18n/credentials.ts';
import { experienceHref, volunteerHref } from '../../i18n/experience.ts';
import { pagePath, projectPath, sectionPath } from '../../components/seo/discovery.ts';
import { sectionId } from '../../i18n/sections.ts';

const collections = {
  projects: projectPath,
  work: experienceHref,
  volunteer: volunteerHref,
  certificates: credentialHref,
};
type Collection = keyof typeof collections;
type PortfolioRecord = CV[Collection][number];

type Page = { key: string; locale: Locale; name: string; urls: Partial<Record<Locale, string>> };
type Entity = { key: string; name: string; text: string; featured?: boolean };

const clean = (value?: string) => (value ?? '')
  .replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, '')
  .replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();

function unique(values: (string | undefined)[]): string[] {
  const distinct = new Map<string, string>();
  for (const value of values) {
    const text = clean(value);
    if (text && !distinct.has(text.toLowerCase())) distinct.set(text.toLowerCase(), text);
  }
  return [...distinct.values()];
}

function publicUrl(value?: string) {
  if (!value) return;
  const url = URL.parse(value);
  if (url?.protocol === 'https:' && !url.username && !url.password) return url.href;
}

function facts(record: PortfolioRecord) {
  if ('keywords' in record && 'description' in record) {
    return [
      `Role: ${record.role}`, `Date: ${record.date}`, ...unique([record.detailSummary, record.description]),
    ];
  }
  if ('issuer' in record) {
    return [
      `${record.type} · ${record.issuer} · ${record.date}${record.endDate ? ` · valid until ${record.endDate}` : ''}`,
      ...unique([record.detailSummary, record.summary]),
    ];
  }
  return [
    `${record.position} · ${record.startDate} to ${record.endDate} · ${record.location}`,
    record.summary,
    ...record.highlights,
  ];
}

export function buildChatKnowledge(site: string) {
  const absolute = (path: string) => new URL(path, site).href;
  const cv = { en: getCV('en'), id: getCV('id') };
  const pages: Record<string, Page> = {};
  const links = new Set<string>();
  const entities: Entity[] = [];
  const counts = { projects: 0, work: 0, volunteer: 0, certificates: 0 };
  const { basics } = cv.en;
  const mail = `mailto:${basics.email}`;
  const contact = [mail, ...basics.profiles
    .filter(({ network }) => network === 'GitHub' || network === 'LinkedIn')
    .map(({ url }) => publicUrl(url)).filter((url): url is string => Boolean(url))];
  const register = (key: string, urls: Page['urls'], names: Partial<Record<Locale, string>>) => {
    for (const locale of LOCALES) {
      const url = urls[locale];
      if (!url) continue;
      links.add(url);
      pages[new URL(url).pathname] = { key, locale, name: names[locale] ?? basics.name, urls };
    }
    return Object.values(urls).join(' | ');
  };
  const both = (path: (locale: Locale) => string) => ({ en: absolute(path('en')), id: absolute(path('id')) });
  const archives = {
    projects: both((locale) => pagePath(locale, '/projects')),
    work: both((locale) => sectionPath(locale, sectionId.experience)),
    volunteer: both((locale) => sectionPath(locale, sectionId.volunteer)),
    certificates: both(credentialsHref),
  };
  const overview = register('profile', both((locale) => pagePath(locale, '/')), { en: basics.name, id: basics.name });
  const projects = register('projects', archives.projects, { en: 'Project archive', id: 'Arsip proyek' });
  const credentials = register('certificates', archives.certificates, { en: 'Credentials and awards', id: 'Sertifikasi dan penghargaan' });
  const sections = Object.entries(sectionId).map(([name, id]) => {
    const urls = both((locale) => sectionPath(locale, id));
    for (const url of Object.values(urls)) links.add(url);
    return `${name}: ${Object.values(urls).join(' | ')}`;
  });
  for (const url of contact) links.add(url);
  const profile = [
    `${basics.name} · ${basics.label} · ${basics.location.region} / ${cv.id.basics.location.region}`,
    clean(basics.summary),
    `Public contact and profiles: ${contact.join(' | ')}`,
    `Skills: ${unique(LOCALES.flatMap((locale) => cv[locale].skills.flatMap(({ keywords }) => keywords))).join(', ')}`,
    `Languages: ${unique(cv.en.languages.map(({ name, level }) => `${name}: ${level}`)).join(', ')}`,
    `Portfolio: ${overview}`, `Project archive: ${projects}`, `Credentials: ${credentials}`, ...sections,
  ].join('\n');

  for (const kind of Object.keys(collections) as Collection[]) {
    const slugs = unique(LOCALES.flatMap((locale) => cv[locale][kind].map(({ slug }) => slug)));
    for (const slug of slugs) {
      const urls: Page['urls'] = {};
      const names: Partial<Record<Locale, string>> = {};
      const records: PortfolioRecord[] = [];
      for (const locale of LOCALES) {
        const record = cv[locale][kind].find((entry) => entry.slug === slug);
        if (!record) continue;
        urls[locale] = absolute(collections[kind](locale, slug));
        names[locale] = clean('organization' in record ? record.organization : record.name);
        records.push(record);
      }
      const key = `${kind}:${slug}`;
      const name = unique(Object.values(names)).join(' / ');
      const stack = unique(records.flatMap((record) => 'keywords' in record ? record.keywords : []));
      const external = unique(records.flatMap((record) => {
        if ('issuer' in record) return [publicUrl(record.url)];
        if ('links' in record) return [record.links?.live, record.links?.repo, record.links?.playStore].map(publicUrl);
        return [];
      }));
      for (const url of external) links.add(url);
      const text = [
        `${kind} · ${name}`, register(key, urls, names),
        ...unique(records.flatMap(facts)),
        stack.length ? `Tools: ${stack.join(', ')}` : '',
        external.join(' | '),
      ].filter(Boolean).join('\n');
      const featured = records.some((record) => 'isPin' in record && record.isPin);
      entities.push({ key, name, text, featured });
      counts[kind]++;
    }
  }
  return { profile, entities, pages, links: [...links], counts, archives };
}

export type ChatKnowledge = ReturnType<typeof buildChatKnowledge>;
