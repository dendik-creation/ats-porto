import type { Locale } from './locales';

export function experienceHref(locale: Locale, slug: string): string {
  return `${locale === 'id' ? '/id' : ''}/experience/${slug}/`;
}

export function volunteerHref(locale: Locale, slug: string): string {
  return `${locale === 'id' ? '/id' : ''}/volunteer/${slug}/`;
}
