import type { Locale } from './locales';

export function credentialHref(locale: Locale, slug: string): string {
  return `${locale === 'id' ? '/id' : ''}/credentials/${slug}/`;
}
