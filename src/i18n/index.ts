import type { Locale } from './locales';
import { DEFAULT_LOCALE, LOCALES } from './locales';
import { cv as enCV } from './cv/en.cv';
import { cv as idCV } from './cv/id.cv';
import enUI from './ui/en';
import idUI from './ui/id';
import type { CV } from '../data/cv';
import type { UiStrings } from './ui.types';

export type { Locale };
export { LOCALES, DEFAULT_LOCALE };

const CVS: Record<Locale, CV> = { en: enCV, id: idCV };
const UIS: Record<Locale, UiStrings> = { en: enUI, id: idUI };

// Each route needs a matching page in the other locale.
for (const collection of ['work', 'volunteer', 'projects', 'certificates'] as const) {
  const enSlugs = enCV[collection].map(({ slug }) => slug);
  const idSlugs = idCV[collection].map(({ slug }) => slug);
  if (new Set(enSlugs).size !== enSlugs.length || JSON.stringify(enSlugs) !== JSON.stringify(idSlugs)) {
    throw new Error(
      `i18n: invalid or mismatched ${collection} slugs.\n  en: ${enSlugs.join(', ')}\n  id: ${idSlugs.join(', ')}`,
    );
  }
}

export function resolveLocale(value: string | undefined): Locale {
  return (LOCALES as readonly string[]).includes(value ?? '') ? (value as Locale) : DEFAULT_LOCALE;
}

export function getCV(locale: Locale): CV {
  return CVS[locale];
}

export function t(locale: Locale): UiStrings {
  return UIS[locale];
}
