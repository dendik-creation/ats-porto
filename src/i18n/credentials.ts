import type { Certificate } from '../data/cv';
import type { Locale } from './locales';

export function credentialsHref(locale: Locale): string {
  return `${locale === 'id' ? '/id' : ''}/credentials/`;
}

export function credentialHref(locale: Locale, slug: string): string {
  return `${credentialsHref(locale)}${slug}/`;
}

export function groupCredentials(certificates: readonly Certificate[]) {
  const newestFirst = [...certificates].sort((a, b) => b.date.localeCompare(a.date));
  return {
    awards: newestFirst.filter(({ type }) => type === 'award'),
    certifications: newestFirst.filter(({ type }) => type === 'certification'),
  };
}
