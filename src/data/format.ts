import type { Locale } from '../i18n/locales';
import { t } from '../i18n';
import type { Project } from './cv';

export function monthYear(value: string, locale: Locale): string {
  if (!value || value === 'Present') return t(locale).common.present;
  const [year, month] = value.split('-');
  if (!month) return year;
  const date = new Date(`${year}-${month}-01T00:00:00Z`);
  return new Intl.DateTimeFormat(locale, { month: 'short', year: 'numeric', timeZone: 'UTC' }).format(date);
}

interface ProjectLink {
  label: string;
  href: string;
}

export function projectLinks(project: Project, locale: Locale): ProjectLink[] {
  const { links } = project;
  if (!links) return [];
  const labels = t(locale).projects.linkLabels;
  return [
    { label: labels.live, href: links.live?.trim() },
    { label: labels.repo, href: links.repo?.trim() },
    { label: labels.playStore, href: links.playStore?.trim() },
  ].filter((link): link is ProjectLink => Boolean(link.href));
}

const ownDomain = 'dendikcreation.dev';

export function externalLinkAttrs(href: string): { target?: '_blank'; rel?: string } {
  let url: URL;
  try {
    url = new URL(href);
  } catch {
    return {};
  }
  if (!['http:', 'https:'].includes(url.protocol)) return {};
  if (url.hostname === ownDomain || url.hostname.endsWith(`.${ownDomain}`)) return {};
  return { target: '_blank', rel: 'noopener noreferrer' };
}
