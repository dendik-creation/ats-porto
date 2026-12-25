import type { Locale } from './locales';

export function experienceHref(locale: Locale, slug: string): string {
  return `${locale === 'id' ? '/id' : ''}/experience/${slug}/`;
}
